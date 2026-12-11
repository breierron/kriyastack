![KARMA कर्म — Karma, lemma karman. Dictionary gloss: action, work, deed, function, duty, practice. A light Wiki and document header using the Karma role icon; project metaphor: ascending steps for approved implementation.](../assets/headers/karma-wiki-light.svg)

# Six-agent Copilot CLI setup

> **Role:** Karma — implementation
> **Authenticated account:** @breierron
> **Date:** 2026-12-10
> **Contribution:** Documented a disposable consumer setup and verified discovery in the local Copilot CLI.
> **Public rationale:** [Issue #150](https://github.com/breierron/kriyastack/issues/150) calls for repeatable setup before Experiment 2.
> **Craft and learning note:** Separate the core contract check from CLI role selection; use missing and malformed profiles to expose fallback or shadowing.
> **Sources:** [Same-Issue approval](https://github.com/breierron/kriyastack/issues/150#issuecomment-7602820831), [#141 readiness record](issue-141-consumer-contract-readiness.md), [Copilot CLI custom-agent guide](https://docs.github.com/en/copilot/how-tos/copilot-cli/customize-copilot/create-custom-agents-for-cli).
> **Status:** Setup verified by Karma and independently reproduced by Lekha.
> **Uncertainty and limits:** Verified on Windows with Copilot CLI 1.0.124; not a test of app behavior, role performance, or remote agent sources.
> **Authority:** This guide does not start Experiment 2 or authorize a sandbox reset, publication, or merge. Mānava retains those decisions.

## 1. Prepare a disposable checkout

Use a fresh PowerShell process. The commands create a new scratch directory
containing a pinned Kriya reference clone, a separate local-only consumer
checkout, and a fresh Copilot home. Do not run these commands against an existing
sandbox. Stop on any unexpected result. This check uses working Copilot
authentication; if the CLI asks for login, use its normal sign-in flow and
record the manual step, not credentials. Do not copy your normal Copilot home.

```powershell
copilot --no-auto-update --version
node --version
git --version
$PSVersionTable.PSVersion.ToString()
[System.Runtime.InteropServices.RuntimeInformation]::OSDescription

$ErrorActionPreference = 'Stop'
$pin = '31d358bd597f2e468226eecdfc524c70cd7dbdb0'
$scratch = Join-Path ([IO.Path]::GetTempPath()) ('kriya-150-' + [guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory $scratch | Out-Null
Set-Location $scratch
git clone https://github.com/breierron/kriyastack.git source
git -C source checkout --detach $pin
if ((git -C source rev-parse HEAD) -ne $pin) { throw 'Source pin mismatch' }
```

Run the existing #141 test **in the source clone**, not the consumer:

```powershell
Push-Location source
node tests/consumer-contract-readiness.test.js
$coreExit = $LASTEXITCODE
Pop-Location
if ($coreExit -ne 0) { throw "#141 test exited $coreExit" }
```

Expect `Consumer contract readiness tests passed.` This exercises the
`.kriya-stack/manifest.json` fixture contract (including valid, missing, and
invalid cases) and its exact four-role allowlist. It does not start Copilot or
prove that any role loads. The CLI smoke test below does not install a
`.kriya-stack/manifest.json` or add either extra role to its `paths`.

```powershell
git init --initial-branch=main seed
git -C seed -c user.name='Disposable Fixture' -c user.email='fixture@example.invalid' commit --allow-empty -m 'Empty consumer fixture'
git clone --no-local seed consumer
git -C consumer remote remove origin
New-Item -ItemType Directory cli-home | Out-Null
$env:COPILOT_HOME = Join-Path $scratch 'cli-home'
Set-Location consumer
git remote
```

`git remote` should print nothing. Do not use `--add-dir`, add plugins, or resume
a session. Copilot can prefer a same-ID personal profile over a project
profile. The fresh home and remote-free checkout reduce those inputs; the
negative control confirms none of the six IDs is supplied before copying.

## 2. Verify consumer discovery

Use explicit `--agent` selection in a new CLI process for each probe.
`--trust-folder` trusts only this prompt-mode session, not future sessions.
The smoke prompt requests no tools and carries no consumer data. Debug logs
and session records stay in scratch; do not publish them.

```powershell
$p = 'Do not use tools. Reply with exactly SETUP-CHECK.'
$roles = 'sutra','dharma','karma','vidya','raksha','lekha'
foreach ($role in $roles) {
    copilot --no-auto-update --trust-folder --disable-builtin-mcps --log-level debug --agent $role -p $p
    "missing $role exit: $LASTEXITCODE"
}
```

For each ID expect `No such agent: <id>` with exit `1` on the tested build.
If an ID resolves before copying, stop: the result cannot be attributed to
the consumer. Then copy the exact #141 files and, separately, the two
experiment-only role profiles. Keep each file at its original relative path.

```powershell
$core = @(
    '.github/agents/dharma.agent.md'
    '.github/agents/karma.agent.md'
    '.github/agents/sutra.agent.md'
    '.github/agents/vidya.agent.md'
    '.github/skills/github-issue-lifecycle/SKILL.md'
    '.github/skills/github-pull-request-lifecycle/SKILL.md'
    'assets/avatars/manifest.json'
    'docs/role-attribution.md'
)
$extra = @('.github/agents/raksha.agent.md','.github/agents/lekha.agent.md')
foreach ($file in ($core + $extra)) {
    $from = Join-Path (Join-Path $scratch source) $file
    New-Item -ItemType Directory -Force (Split-Path $file) | Out-Null
    Copy-Item $from $file
    if ((Get-FileHash $file).Hash -ne (Get-FileHash $from).Hash) {
        throw "Copy mismatch: $file"
    }
}
'All ten copies match'

foreach ($role in $roles) {
    copilot --no-auto-update --trust-folder --disable-builtin-mcps --log-level debug --agent $role -p $p
    "present $role exit: $LASTEXITCODE"
}
```

In the tested build, each successful selection named the consumer's matching
`.github/agents/<id>.agent.md` in an `unknown field ignored: target` warning,
then returned `SETUP-CHECK` with exit `0`. The warning is a nonfatal
compatibility observation, not an instruction to rewrite the profiles. A
model reply or exit `0` alone does not establish which profile loaded; use the
explicit selection, project-file diagnostic, and missing control together.

Verify that malformed guidance is rejected, not treated as missing or
silently replaced by the default agent. Only run this in the disposable
consumer. Back up each selected profile outside the checkout and restore it
before moving to the next one.

```powershell
$invalid = "---`nname: Broken`ndescription: [unterminated`n---`nDisposable invalid profile."
foreach ($role in 'raksha','lekha') {
    $file = ".github/agents/$role.agent.md"
    $backup = Join-Path $scratch "$role.agent.md"
    Move-Item $file $backup -ErrorAction Stop
    try {
        Set-Content -Path $file -Value $invalid -Encoding utf8 -ErrorAction Stop
        copilot --no-auto-update --trust-folder --disable-builtin-mcps --log-level debug --agent $role -p $p
        "invalid $role exit: $LASTEXITCODE"
    } finally {
        Move-Item -Force $backup $file -ErrorAction Stop
    }
}
```

Expect `Failed to select agent` with a file-specific malformed YAML diagnostic
and exit `1`. A missing profile has no file and returns `No such agent`.
A fallback reply or successful selection from another source is not a pass.
If a role cannot be verified through this project path, report the blocker;
do not change the core contract or substitute a personal profile.

## 3. Select a role and hand off

From the consumer root, the verified launch form is `copilot --agent <id> -p
"<prompt>"` (use the flags above for a smoke probe). For interactive use, the
CLI also documents `copilot --agent <id>` or starting `copilot` and using
`/agent` to select Sūtra, Dharma, Karma, Vidyā, Raksha, or Lekha. The pinned
profiles may show the older labels `Sutra` and `Vidya`; the selectors remain
`sutra` and `vidya`. Trust the
disposable folder if prompted. Inspect `/agent` and `/env` for loaded roles
and sources; if provenance is unclear, use the controlled probes above.
Do not treat role prose or a picker label alone as source evidence. Exit the
test PowerShell process to discard its temporary `COPILOT_HOME` override.

This is a role-loading check, not a proof that every linked Kriya document,
asset, skill, or workflow is available in the consumer. Use the pinned Kriya
source for referenced material outside the copied files. Keep the extra
profiles experiment-only; no app configuration, plugins, or runtime
integration is needed.

For independent reproduction, use a fresh session in a **separate disposable
checkout** and follow the guide without coaching from its author. Record the
results, corrections, manual steps, and environment limits separately from the
author's checks. See [Karma's dated verification and the separately attributed
Lekha walkthrough](issue-150-six-agent-verification-2026-12-10.md).

**2026-12-10 revision (evidence update):** The walkthrough reproduced the guide
at `29b71f3fd00962850933fabb44bef4e254fbea1b`. The commands and tested setup
are unchanged; the handoff now points to the completed walkthrough and its
limits. This does not start Experiment 2.
