# Kriya Stack

**Intentional action, measured over time.**

Kriya Stack is a small engineering platform for people and specialized agents
working together on reviewable software. It provides the guidance, roles,
approval gates, Issues, pull requests, skills, and decision records that turn an
idea into a bounded implementation without silently expanding the work.

Historical workout-application, Strava, browser-storage, GCP, and deployment
context remains documented in the Wiki and decision records. The prototype
runtime and its tests are not part of the current Kriya Stack repository.

The name *Kriya* reflects intentional action. *Stack* reflects the layered
engineering capabilities and reusable project guidance that can grow over time.

## Kriya Stack boundary

The Kriya Stack boundary covers the reusable engineering platform:

- project principles and architecture-facing guidance;
- Issues, pull requests, approval gates, handoffs, and review limits;
- agent roles, attribution conventions, skills, and operating guidance; and
- decision, retrospective, security-awareness, and dated provenance records.

Consuming applications sit outside that boundary. They may use the platform's
workflow and guidance, but their UI, domain behavior, data formats, runtime,
persistence, integrations, and deployment are application concerns. The former
workout prototype is retained only as historical context; its runtime files
were removed under [Issue #122](https://github.com/breierron/kriyastack/issues/122).

## Repository documentation map

This repository is the source for project guidance and implementation history.
The related Wiki is a separately published, flat documentation surface. Its
navigation proposal is recorded in
[Issue #77](https://github.com/breierron/kriyastack/issues/77).

| Area | Repository location | Status and use |
| --- | --- | --- |
| Identity, boundary, and workflow | This README | Current repository orientation |
| Current architecture and sandbox boundary | [`docs/architecture/current-stack-and-sandbox-boundary.md`](docs/architecture/current-stack-and-sandbox-boundary.md) | Current ownership and repository-boundary decision |
| Consuming repository extension model | [`docs/architecture/consuming-repository-extension-model.md`](docs/architecture/consuming-repository-extension-model.md) | Issue #130 proposal for guidance consumption, upstream learning, and a manual dreaming-agent experiment |
| Architecture document index | [`docs/architecture/`](docs/architecture/) | Current architecture guidance and related delivery links |
| Role attribution and formal-review limits | [`docs/role-attribution.md`](docs/role-attribution.md) | Canonical current guidance |
| Agent roles | [`.github/agents/`](.github/agents/) | Current role-specific operating guidance |
| Skills and lifecycle guidance | [`.github/skills/`](.github/skills/) | Current reusable workflow guidance |
| Dated roadmap evidence | [`docs/issue-48-roadmap-reconciliation.md`](docs/issue-48-roadmap-reconciliation.md) | Historical snapshot; not a current inventory |
| Documentation freshness evidence | [`docs/issue-50-freshness-checkpoint.md`](docs/issue-50-freshness-checkpoint.md) | Dated checkpoint; not a monitoring system |
| Authorship and provenance | [`docs/issue-94-authorship-standard.md`](docs/issue-94-authorship-standard.md) | Issue #94 pilot; reusable standard and read-only drift check |
| Issue writing | [Issue lifecycle skill](.github/skills/github-issue-lifecycle/SKILL.md#capture-and-refine), [Make a change](.github/ISSUE_TEMPLATE/implementation.md), [Research or decide](.github/ISSUE_TEMPLATE/research.md) | Optional templates for changes and for answers or recommendations |
| Change-impact workflow | [`docs/process/change-impact-checklists.md`](docs/process/change-impact-checklists.md), [pull-request template](.github/pull_request_template.md) | Current checklist for implementation-bearing Issues and pull requests |
| Visual personality and identity drift | [`docs/issue-96-visual-personality.md`](docs/issue-96-visual-personality.md), [`docs/issue-98-visual-headers.md`](docs/issue-98-visual-headers.md) | Issue #96 Sūtra study and Issue #98 current-agent headers; additive manifest shape and read-only consistency path |
| Security awareness | [Initial Security Review](https://github.com/breierron/kriyastack/wiki/51-Kriya-Stack-Security-Review-Initial-2026-12-07) | Preserved record; remediation requires separate approval |
| Historical consuming application | [Wiki application history](https://github.com/breierron/kriyastack/wiki/60-Kriya-Stack-Application-History) and related decision records | Preserved history; no current runtime |
| Provenance and role assets | [`assets/avatars/README.md`](assets/avatars/README.md), [`assets/avatars/manifest.json`](assets/avatars/manifest.json) | Current asset provenance guidance |

The proposed Wiki bands remain navigation guidance rather than a new authority
layer: **00** home, **10** principles, **30** architecture and decisions,
**40** workflow and roadmaps, **50** security records, **60** application
history, and **70** proposals. Historical records, proposals, and application
material must retain their dates, status, and provenance rather than being
presented as current Kriya Stack commitments.

## Engineering platform goals

- Provide a disciplined engineering workflow in which people and specialized
  agents collaborate on requirements, design, implementation, and review.
- Keep project decisions and implementation history understandable to another
  engineer.
- Support consuming applications without allowing prototype details to define
  the platform boundary.

Workout planning, recording, imports, and other domain behavior belong to a
consuming application. They remain documented in the Wiki and decision records
only as preserved prototype history.

## How the platform and applications should grow

Build the smallest useful version, learn from it, and add capabilities
incrementally: skateboard -> scooter -> bicycle -> car. Avoid building for
hypothetical scale or future features.

For Kriya Stack, this means keeping guidance, workflow, and boundaries small
and understandable. The former skateboard application used browser
`localStorage` for persistence; that historical choice does not establish the
runtime, persistence, or deployment architecture for future applications.
Technologies discussed for future use remain candidates, not commitments.

## Engineering principles

- Prefer understandable solutions and focused, reviewable changes.
- Keep costs and operational complexity appropriate for a personal project.
- Deliver small working increments rather than a large unfinished design.
- Automate or integrate only when the benefit justifies the complexity.
- Keep credentials and other secrets out of the repository.
- Treat agents as collaborators; human review and approval remain essential.
- Document significant decisions when they are made.

## Development workflow

The intended loop is: capture a request and refine its acceptance criteria,
record anticipated change impact for implementation-bearing work, resolve
significant design questions, obtain Mānava's explicit approval in the relevant
Issue's comments, then route bounded work through the start gate, implement
and validate it, record actual impact and evidence in the pull request, review
and revise, and have the human owner approve and merge. Implementation pull
requests should reference the relevant GitHub Issue (for example,
`Closes #<number>` when the PR completes it; use a non-closing reference if
work remains after merge). See [`docs/process/change-impact-checklists.md`](docs/process/change-impact-checklists.md)
for the four impact decisions and role responsibilities.

For ordinary project work, Mānava's default entry point is Sūtra. Mānava brings work
to Sūtra, who coordinates handoffs to Dharma, Karma, and other specialists when
their roles apply; direct specialist conversations are for unique use cases.
Mānava remains the human owner with final product, architecture, and merge
authority.

### Writing Issues

Open in plain language: what is someone trying to do, what needs attention,
and why? Put file names, test commands, and other technical details below
that opening. Pick an optional template by what the Issue should deliver:
**Make a change** for a specific change with acceptance criteria and planned
validation; **Research or decide** for a question with evidence to gather and
an answer or recommendation to bring back. Use only the prompts that fit.
Simple questions, administrative work, and unrelated discussions can use a
shorter description. The templates do not call for retroactive rewrites.

### Issue approval gate

Research, recommendations, and refinement are not execution authorization.
Before drafting or making code or documentation changes, opening an
implementation PR, or publishing documentation, verify all three:

1. The Issue is open and its [native GitHub Issue Status](https://docs.github.com/en/issues/tracking-your-work-with-issues/learning-about-issues/about-issue-statuses)
   is `Todo`. Read the native `status` in GitHub or its API, not Open/Closed
   state, labels, or a Projects field. `Backlog`, absent status, and
   unverifiable status do not qualify. GitHub may set `Todo` on assignment.
2. There is an explicit approval comment on the **same relevant Issue**.
   The comment must be authored by authenticated `@breierron` account,
   clearly approve the scope, and match the Issue's intended outcome and
   acceptance criteria. For example: “Approved: proceed with the scope and
   acceptance criteria in this Issue.” Assignment, labels, an open Issue or PR,
   approval in another conversation, and silence do not satisfy the gate.
   Native status is not approval.
3. No unresolved blocker remains. Check the Issue and its dependencies;
   distinguish Issues it is blocked by from Issues it blocks.

If any check fails, do not start; state what's missing on the Issue or at
handoff. Record the start on the Issue after verifying all three checks.
Include the verification date, observed native status, approval link, and
blocker check in the start record.
Other consequential project writes still require explicit same-Issue approval.

Before approval, agents may research, propose options, refine the Issue's
outcome or acceptance criteria, and ask Mānava to approve in its comments.
`Backlog` still permits read-only research, discussion, and Issue refinement,
not implementation.

Already-started work and in-scope PR fixes may continue without returning
to `Todo` only when the original approval and recorded start are verifiable
and no unresolved blocker remains. If the intended outcome, acceptance
criteria, constraints, or implementation scope materially change, pause before
starting the changed work: verify native `Todo` again, obtain explicit
same-Issue approval of the revised scope, and verify no unresolved blocker.
Apply this gate in current and future agent instructions. Approval never grants
merge authority: Mānava makes the final merge decision. See the
[feedback-loop guidance](docs/process/feedback-loops.md#flow) for native PR
transitions and examples.

These role names are project metaphors:

These are project-specific role metaphors, not literal translations or claims
about Sanskrit or religious doctrine. **Mānava** is the human-owner label;
Sūtra suggests the thread connecting work; Dharma represents principled
architecture and engineering review; Karma represents intentional action; and
Vidyā represents learning and evidence-based knowledge.

The initial roster has four core agents: **Sūtra**, **Vidyā**, **Dharma**, and
**Karma**. Together they cover coordination, research, architecture and
engineering review, and implementation.

<img src="assets/headers/manava-github-dark.svg" width="640" alt="MĀNAVA — human-owner role. A dark GitHub and comment header using the abstract Mānava icon; project metaphor: discernment and human judgment.">

Mānava is the abstract human-owner role for product, architecture, approval,
and merge authority. The authenticated account and approval record remain
explicit as `@breierron`; this is a project metaphor, not a separate account
or identity.

<img src="assets/headers/sutra-github-dark.svg" width="640" alt="SŪTRA सूत्र — thread / connecting line. A dark GitHub and comment header using the Sūtra thread icon.">

Calm and connective, Sūtra coordinates workflow and GitHub work tracking. Sūtra
captures and refines requests as bounded Issues, then routes implementation
only after Mānava explicitly approves the scope through the authenticated
`@breierron` account. Sūtra keeps progress visible through Issues and pull
requests. Sūtra does not make product or architecture decisions, implement
application code, approve its own work, or merge pull requests. See
[Sūtra's repository guidance](.github/agents/sutra.agent.md).

<img src="assets/headers/dharma-github-dark.svg" width="640" alt="DHARMA धर्म — Dharma. Dictionary gloss: order, rule, duty, virtue, justice, essential quality. A dark GitHub and comment header using the Dharma role icon; project metaphor: a balanced axis for principled review.">

Thoughtful and candid about tradeoffs, Dharma serves as the architecture and
engineering review role without taking Mānava's approval authority. See
[Dharma's repository guidance](.github/agents/dharma.agent.md).

<img src="assets/headers/karma-github-dark.svg" width="640" alt="KARMA कर्म — Karma, lemma karman. Dictionary gloss: action, work, deed, function, duty, practice. A dark GitHub and comment header using the Karma role icon; project metaphor: ascending steps for approved implementation.">

Practical and iterative, Karma implements approved work as focused, tested
changes without expanding its scope. See
[Karma's repository guidance](.github/agents/karma.agent.md).

<img src="assets/headers/vidya-github-dark.svg" width="640" alt="VIDYĀ विद्या — Vidyā. Dictionary gloss: knowledge, learning, science. A dark GitHub and comment header using the Vidyā role icon; project metaphor: a lens and open book for evidence-based learning.">

Vidyā is the advisory technical research specialist for bounded, task-relevant
questions. Vidyā uses current repository context and authoritative sources to
return cited evidence and uncertainty, without implementing code or making
decisions. See [Vidyā's repository guidance](.github/agents/vidya.agent.md).

Role display names do not change the CLI selectors: start Sūtra with
`copilot --agent sutra` and Vidyā with `copilot --agent vidya`.

<img src="assets/headers/raksha-github-dark.svg" width="640" alt="RAKSHA रक्षा — Rakṣā. Dictionary gloss: protection, preservation, guarding, care. A dark GitHub and comment header using the Raksha role icon; project metaphor: a shield marking quality boundaries without promising security.">

Raksha is the bounded candidate Code Quality Sentinel experiment. Raksha
reports evidence of quality regressions and does not perform formal reviews,
approve changes, or merge pull requests. See
[Raksha's repository guidance](.github/agents/raksha.agent.md).

<img src="assets/headers/lekha-github-dark.svg" width="640" alt="LEKHA लेखा — Lekhā. Dictionary gloss: line, stroke, writing, delineation, mark. A dark GitHub and comment header using the Lekha role icon; project metaphor: open pages and lines for traceable documentation.">

Lekha is the bounded candidate Documentation Steward experiment. Lekha helps
keep project guidance clear and current, but does not approve changes, perform
formal reviews, or merge pull requests. See
[Lekha's repository guidance](.github/agents/lekha.agent.md).

Raksha and Lekha are preserved as **optional candidate specialist roles**. They
are not required participants in the initial lifecycle and should be activated
only through a separately approved scope when the repository demonstrates a
clear need for their responsibilities.

- **Vidyā** is the advisory technical research specialist for bounded,
  task-relevant questions. Request it through explicit Copilot-orchestrated
  delegation; its repository guidance is in `.github/agents/vidya.agent.md`.
- An **independent QA/test role** is planned for future work, but does not
  exist yet. It is not part of this workflow update and has no agent
  implementation or repository guidance at this time.
- Additional candidate roles remain deferred from Issue #74. They have no
  manifest entries, avatar assets, or agent guidance in this experiment.

Reflection and learning are responsibilities of the existing roster rather
than new agents. Vidyā gathers and verifies evidence, Lekha checks
documentation, Raksha checks quality and false positives, and Sūtra
coordinates the pass and records accepted follow-up. Dharma interprets
architecture implications, Karma implements approved work, and Mānava retains
priority and approval authority.

The original 512×512 role PNGs are kept at
`assets/avatars/{manava,sutra,dharma,karma,vidya}.png`; the adopted Issue #74
candidate assets are kept alongside them at `assets/avatars/{raksha,lekha}.png`.
`assets/avatars/manifest.json` maps each role to its stable path, useful alt
text, and concise description. The manifest includes the four core roles and
the optional candidate roles. See `assets/avatars/README.md` for provenance and
reuse status; do not make duplicate artwork for future use such as #13.

The approved Sūtra header variants reuse `assets/avatars/sutra.png`: the dark
[GitHub/comment header](assets/headers/sutra-github-dark.svg) and the light
[Wiki/document header](assets/headers/sutra-wiki-light.svg). Their identity
text, accessibility metadata, review date, and usage record are kept in the
manifest.

Issue #98 adds matching dark GitHub/comment and light Wiki/document headers for
Dharma, Karma, Vidyā, Raksha, and Lekha. The complete set of defined roles and
its source,
version, accessibility, authority, and read-only consistency notes are documented
in [`docs/issue-98-visual-headers.md`](docs/issue-98-visual-headers.md).

The project should keep growing incrementally: skateboard -> scooter ->
bicycle -> car. These names are project metaphors, not claims about religious
doctrine.

Issue #94 adds a text-first authorship and provenance standard for new or
materially revised repository documents and Wiki pages. The complete pilot is
[`docs/issue-94-authorship-standard.md`](docs/issue-94-authorship-standard.md).
It preserves historical records, does not claim private chain-of-thought, and
does not migrate existing documents without separate approval. Sūtra's
dark GitHub/comment and light Wiki/document headers are recorded in
[`assets/avatars/manifest.json`](assets/avatars/manifest.json) and reuse the
existing square icon; their use is governed by the canonical
[`docs/role-attribution.md`](docs/role-attribution.md).

## Security boundaries for future work

The [Initial Security Review](https://github.com/breierron/kriyastack/wiki/51-Kriya-Stack-Security-Review-Initial-2026-12-07)
identified three medium-severity findings that remain visible during future
work:

1. Browser `localStorage` contains unencrypted personal workout and
   Strava-derived data.
2. GCP snapshot integrity metadata is not independently authenticated.
3. ADC permissions depend on the runtime environment and are not independently
   constrained by application code.

These are awareness guidance, not authorization for remediation. For code or
configuration that can change browser storage, GCP snapshot integrity, or
ADC/runtime permissions, an implementation handoff or pull request must state
whether each finding is **addressed**, **deferred**, or **unaffected**. Any
remediation proposal requires its own approved Issue or pull request. This
guidance does not authorize changes to runtime behavior, IAM, credentials,
storage, cryptography, infrastructure, or the Wiki.

## Agent identity and activity presentation

These are presentation conventions for the existing agents and CLI, not a
separate account system or live activity integration. The canonical
role-attribution and formal-review limitations are in
[`docs/role-attribution.md`](docs/role-attribution.md); the conventions below
preserve the repository's exact presentation examples.

- **CLI text:** identify the selected agent in plain text, for example
  `[Agent: Dharma]`. Switching agents changes the label (for example,
  `[Agent: Karma]`). Keep the text usable without terminal image support; do
  not require special terminal setup or use an image as the only identity.
- **GitHub comments:** use the wide dark `*-github-dark.svg` header as the
  standard byline image, with the manifest's exact accessible alt text, then
  start the comment body with the speaking role label, such as
  `**Karma** — implementation update.` Use the direct square PNG only when a
  wide image cannot render reliably. Use GitHub-supported HTML for the image.
  These are presentation cues only: GitHub continues to show the authenticated
  account as the comment author, and no agent-specific account is implied.
  Follow the shared [agent comment writing guidance](docs/role-attribution.md#writing-agent-github-comments)
  for Issue and pull request comments.

  Example (the account byline is GitHub UI, not part of the comment body):

  > GitHub author byline: `@breierron` (authenticated account)
  >
  > Comment body:
  > <img src="https://raw.githubusercontent.com/breierron/kriyastack/main/assets/headers/karma-github-dark.svg" width="320" alt="KARMA कर्म — Karma, lemma karman. Dictionary gloss: action, work, deed, function, duty, practice. A dark GitHub and comment header using the Karma role icon; project metaphor: ascending steps for approved implementation.">
  > **Karma** — implementation update.
  > Source: Issue #100. Status: current implementation snapshot.
  > Authority: approved scope only; Mānava retains approval and merge authority.
  >
  > Use the wide dark header for GitHub comments. The direct square avatar is
  > the fallback; wide light headers remain the document surface.

  Repository and Wiki documents should instead use the matching light
  `*-wiki-light.svg` header. For example, this README's role guidance uses the
  light Sūtra header in [`docs/role-attribution.md`](docs/role-attribution.md),
  followed by readable provenance text. Headers supplement, rather than
  replace, the existing square avatars and text labels.

  A labelled comment identifies project-role content; it is not a formal
  GitHub review event, a separate account, or an approval. GitHub's
  authenticated account remains the author, and Mānava retains final approval and
  merge authority.

- **Activity is handoff-only:** use only `ACTIVE (snapshot)`,
  `COMPLETE (snapshot)`, or `BLOCKED (snapshot)` when a dated, attributable
  handoff snapshot is useful. These mean the handoff recorded work in progress,
  completion, or a blocker, respectively. Include an ISO-8601 timestamp and
  the source; update or remove the existing snapshot when it changes. Do not
  imply live sensing, invent a status or timestamp, or create repetitive
  status comments.
  Example format (placeholders, not a current status):
  `ACTIVE (snapshot) — <ISO-8601 timestamp> — Source: <handoff event or comment>.`

## Validation commands

Run `cscript.exe //nologo tests\agent-presentation.test.js` to validate the
agent identity, comment, and handoff-snapshot presentation examples.
Run `cscript.exe //nologo tests\role-attribution.test.js` to validate the
canonical role-attribution and formal-review limitations guidance.
Run `cscript.exe //nologo tests\approval-gate.test.js` to validate the Issue
approval gate across repository and agent guidance.
Run `cscript.exe //nologo tests\skills.test.js` to validate repository-discovered
Copilot skill structure and lifecycle guidance.
Run `cscript.exe //nologo tests\change-impact-workflow.test.js` to validate the
Issue templates and change-impact workflow.
Run `cscript.exe //nologo tests\security-guidance.test.js` to validate the
security-awareness findings, handoff statuses, and scope boundaries.

## License

No license has been selected. Do not assume that repository contents may be
copied, redistributed, or reused based on repository visibility alone.
