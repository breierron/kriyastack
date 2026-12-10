![KARMA कर्म — Karma, lemma karman. Dictionary gloss: action, work, deed, function, duty, practice. A light Wiki and document header using the Karma role icon; project metaphor: ascending steps for approved implementation.](../assets/headers/karma-wiki-light.svg)

# Six-agent setup verification — 2026-12-10

> **Role:** Karma — implementation verification
> **Authenticated account:** @breierron
> **Date:** 2026-12-10
> **Contribution:** Ran the setup and role-loading probes in a fresh disposable consumer checkout.
> **Public rationale:** Record whether the six roles load from consumer files, not from inherited role definitions.
> **Craft and learning note:** A successful reply alone is ambiguous. Explicit selection, project-file diagnostics, and negative controls make the source attributable.
> **Sources:** [Issue #150](https://github.com/breierron/kriyastack/issues/150), [implementation start](https://github.com/breierron/kriyastack/issues/150#issuecomment-7602932664), [setup commands](issue-150-six-agent-setup.md), [#141 readiness record](issue-141-consumer-contract-readiness.md).
> **Status:** Karma's dated verification with a separately attributed independent Lekha walkthrough.
> **Uncertainty and limits:** This is a local Windows CLI smoke test, not a result for the interactive picker, another CLI build, or the real experiment checkout.
> **Authority:** Evidence only. Mānava retains approval, publication, and merge authority.

## Environment and commands

- `copilot --no-auto-update --version`: `GitHub Copilot CLI 1.0.124.`
- `node --version`: `v24.24.0`
- `git --version`: `git version 2.56.1.windows.1`
- `$PSVersionTable.PSVersion.ToString()`: `7.7.0`
- `[System.Runtime.InteropServices.RuntimeInformation]::OSDescription`:
  `Microsoft Windows 10.0.26300`
- `git -C source rev-parse HEAD` matched
  `31d358bd597f2e468226eecdfc524c70cd7dbdb0`.

The six PowerShell blocks in the [guide](issue-150-six-agent-setup.md)
are the commands for the recorded run, in order. The run cloned pinned
Kriya `source`, cloned an empty local Git seed into `consumer`, removed
the consumer remote, and pointed `COPILOT_HOME` at a new `cli-home`.
`git remote` printed nothing in the consumer, and the isolated home
contained no personal agent files. No login, trust prompt, manual file
edits, or correction to the guide's commands was needed during the run.
Working authentication was already available to the CLI in this environment.

## #141 core readiness (separate check)

In the pinned source clone, `node tests/consumer-contract-readiness.test.js`
printed `Consumer contract readiness tests passed.` and exited `0`. It
validated the existing manifest cases and exact four-role allowlist. It
did not load any agents. The six-role probes used project files only, not a
modified contract manifest.

## Consumer role loading

Each probe used a fresh process in the consumer root:

```powershell
copilot --no-auto-update --trust-folder --disable-builtin-mcps --log-level debug --agent $role -p 'Do not use tools. Reply with exactly SETUP-CHECK.'
```

Paths below are relative to the consumer root; private paths, raw session
records, and usage data are omitted.

| Requested ID | Before copy | With matching pinned file |
| --- | --- | --- |
| `sutra` | `No such agent: sutra` (1) | `.github/agents/sutra.agent.md` warning; `SETUP-CHECK` (0) |
| `dharma` | `No such agent: dharma` (1) | `.github/agents/dharma.agent.md` warning; `SETUP-CHECK` (0) |
| `karma` | `No such agent: karma` (1) | `.github/agents/karma.agent.md` warning; `SETUP-CHECK` (0) |
| `vidya` | `No such agent: vidya` (1) | `.github/agents/vidya.agent.md` warning; `SETUP-CHECK` (0) |
| `raksha` | `No such agent: raksha` (1) | `.github/agents/raksha.agent.md` warning; `SETUP-CHECK` (0) |
| `lekha` | `No such agent: lekha` (1) | `.github/agents/lekha.agent.md` warning; `SETUP-CHECK` (0) |

All ten copied files matched the pinned source by `Get-FileHash`. In the
valid case, the CLI named the selected project file with the same nonfatal
message for all six: `unknown field ignored: target`. No profile was edited
to suppress the warning. No role resolved when its file was absent.

With the deliberately malformed YAML in place, each experiment-only role
failed with exit `1` and no `SETUP-CHECK` reply. The `lekha` diagnostic was:

```text
Failed to select agent: Error: Custom agent 'lekha' failed to load: .github\agents\lekha.agent.md: custom agent markdown frontmatter is malformed: failed to parse YAML frontmatter: did not find expected ',' or ']' at line 3 column 1, while parsing a flow sequence at line 2 column 14
```

The `raksha` diagnostic was identical with `raksha` in both places.
The files were restored and all ten hashes matched again. The fixture
distinguished absent files, rejected files, and successful selection;
neither failure case reached a default-agent reply. Both extra profiles
loaded through the same project path without a core-contract change.

## Change impact and handoff

- **Documentation:** Added the guide and this evidence. Existing guidance
  and historical records for #141, #143, and #144 are unchanged.
- **Tests:** Ran the existing #141 test and the disposable CLI probes;
  no new test infrastructure. Also ran all 16 `tests/*.test.js` files using
  `cscript.exe //Nologo <test>` for the Windows Script Host tests and
  `node <test>` for the Node tests. Fourteen passed. Two failed the same way
  on unchanged `main` at the pinned revision:
  `retrospective-decision-record.test.js` expects `assets/avatars/karma.png`
  in the skill, and `vidya-agent.test.js` expects `### Vidya` in README.
  `node .kriya/test-ceremony-trail.mjs` passed all 16 fixtures.
- **Security:** Browser `localStorage`, GCP snapshot integrity, and ADC
  permissions are each **unaffected**: only setup documentation and
  disposable CLI checks were involved. No access or credentials changed.
- **Limits and routing:** No loading blocker on the tested path. The
  `target` warning and the two baseline test failures remain. See the
  independent walkthrough below. Dharma review is pending. No existing
  sandbox was reset or used.

## Independent Lekha walkthrough — 2026-12-10

**Verification role:** Lekha. **Evidence source:** Mānava's handoff of
Lekha's independent results for #150, summarized here by Karma. This is
not a second run by Karma or a formal review.

Lekha followed only the guide at
`29b71f3fd00962850933fabb44bef4e254fbea1b`, in a separate disposable,
remote-free consumer checkout with a fresh Copilot home. The Windows
environment, Copilot CLI `1.0.124`, and pinned Kriya source
`31d358bd597f2e468226eecdfc524c70cd7dbdb0` matched Karma's run.

| Check | Lekha's observed result |
| --- | --- |
| Separate #141 check: `node tests/consumer-contract-readiness.test.js` | Passed, exit `0`. |
| Missing profiles, before copying | All six explicit IDs returned `No such agent`, exit `1`. |
| Pinned copies and explicit selection | All ten hashes matched. Each of the six IDs selected its matching consumer project file, named by the nonfatal `unknown field ignored: target` warning (absolute path omitted), then returned `SETUP-CHECK`, exit `0`. |
| Malformed Raksha and Lekha profiles | Both failed with file-specific YAML diagnostics using relative `.github\agents\…` paths, exit `1`. Neither fell back nor returned `No such agent`. The restored files matched the pinned hashes. |

Lekha's own checking wrapper initially expected an absolute path for the
malformed-file diagnostic. After confirming the profiles had been restored,
Lekha corrected that wrapper to accept the relative path and reran both
malformed cases. No guide command or profile change was needed, and there
were no manual login or trust steps or unresolved blockers. The disposable
checkout was cleaned up. The walkthrough did not test the interactive
picker, cold authentication, other builds, or role behavior beyond
selection.
