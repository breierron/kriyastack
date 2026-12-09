# Kriya Stack

**Intentional action, measured over time.**

Kriya Stack is an engineering platform for disciplined, reviewable software
work by people and specialized agents. It provides the repository guidance,
roles, approval gates, Issues, pull requests, skills, and decision records that
help a project move from an idea to a bounded implementation without silently
expanding scope.

This repository also contains a small workout application prototype. That
application is a consuming application and transition context for the
engineering platform, not the identity or architectural boundary of Kriya
Stack. Its workout, Strava, browser-storage, GCP, and deployment details remain
preserved as application history until separately approved work moves them.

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
persistence, integrations, and deployment are application concerns. The
workout prototype in this repository is retained as a consuming-application
and transition record; this Issue does not extract, rewrite, or remove it.

## Repository documentation map

This repository is the source for project guidance and implementation history.
The related Wiki is a separately published, flat documentation surface; its
taxonomy proposal is recorded in [Issue #77](https://github.com/breierron/kriyastack/issues/77).

| Area | Repository location | Status and use |
| --- | --- | --- |
| Identity, boundary, and workflow | This README | Current repository orientation |
| Current architecture and sandbox boundary | [`docs/architecture/current-stack-and-sandbox-boundary.md`](docs/architecture/current-stack-and-sandbox-boundary.md) | Current ownership and repository-boundary decision |
| Architecture document index | [`docs/architecture/`](docs/architecture/) | Current architecture guidance and related delivery links |
| Role attribution and formal-review limits | [`docs/role-attribution.md`](docs/role-attribution.md) | Canonical current guidance |
| Agent roles | [`.github/agents/`](.github/agents/) | Current role-specific operating guidance |
| Skills and lifecycle guidance | [`.github/skills/`](.github/skills/) | Current reusable workflow guidance |
| Dated roadmap evidence | [`docs/issue-48-roadmap-reconciliation.md`](docs/issue-48-roadmap-reconciliation.md) | Historical snapshot; not a current inventory |
| Documentation freshness evidence | [`docs/issue-50-freshness-checkpoint.md`](docs/issue-50-freshness-checkpoint.md) | Dated checkpoint; not a monitoring system |
| Authorship and provenance | [`docs/issue-94-authorship-standard.md`](docs/issue-94-authorship-standard.md) | Issue #94 pilot; reusable standard and read-only drift check |
| Visual personality and identity drift | [`docs/issue-96-visual-personality.md`](docs/issue-96-visual-personality.md), [`docs/issue-98-visual-headers.md`](docs/issue-98-visual-headers.md) | Issue #96 Sutra study and Issue #98 current-agent headers; additive manifest shape and read-only consistency path |
| Security awareness | [Initial Security Review](https://github.com/breierron/kriyastack/wiki/51-Kriya-Stack-Security-Review-Initial-2026-12-07) | Preserved record; remediation requires separate approval |
| Consuming application | `index.html`, `app.js`, workout modules, and persistence helpers | Prototype and transition context |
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

Workout planning, recording, imports, and other domain behavior belong to the
consuming application. They remain documented below only as preserved
prototype context.

## How the platform and applications should grow

Build the smallest useful version, learn from it, and add capabilities
incrementally: skateboard -> scooter -> bicycle -> car. Avoid building for
hypothetical scale or future features.

For Kriya Stack, this means keeping guidance, workflow, and boundaries small
and understandable. The retained skateboard consuming application is a local
browser application that uses browser `localStorage` for persistence. That
choice is limited to the prototype and does not establish the application
runtime, persistence, or deployment architecture for future versions.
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
resolve significant design questions, obtain Ron's explicit approval in the
relevant Issue's comments, then assign bounded implementation work, implement
and validate it, review and revise, and have the human owner approve and merge.
Implementation pull requests should reference the relevant GitHub Issue (for
example, `Closes #<number>` when the work completes it), but an Issue is not
required for unrelated or trivial work. GitHub Issues and pull requests provide
lifecycle visibility without requiring a project board, mandatory templates,
or extra ceremony. The first implementation should be small enough to exercise
this workflow as well as deliver value.

For ordinary project work, Ron's default entry point is Sutra. Ron brings work
to Sutra, who coordinates handoffs to Dharma, Karma, and other specialists when
their roles apply; direct specialist conversations are for unique use cases.
Ron remains the human owner with final product, architecture, and merge
authority.

### Issue approval gate

Research, recommendations, and refinement are not execution authorization.
Before implementation or another consequential project write (including
repository edits, Wiki publication, or creating/updating an implementation
pull request), verify an explicit approval comment on the **same relevant
Issue**. The comment must be authored by Ron's GitHub account (`@breierron`),
clearly approve the scope, and match the Issue's intended outcome and
acceptance criteria. For example: “Approved: proceed with the scope and
acceptance criteria in this Issue.” Assignment, labels, an open Issue or PR,
approval in another conversation, and silence do not satisfy the gate.

Before approval, agents may research, propose options, refine the Issue's
outcome or acceptance criteria, and ask Ron to approve in its comments; these
activities do not authorize implementation or other consequential writes. If
the intended outcome, acceptance criteria, constraints, or implementation
scope materially change after approval, pause and obtain Ron's explicit
approval of the revised scope in the same Issue before proceeding. Apply this
gate in current and future agent instructions, and state how the approval was
verified. Approval never grants merge authority: Ron makes the final merge
decision.

The project uses these role names as development metaphors:

These are project-specific role metaphors, not literal translations or claims
about Sanskrit or religious doctrine. **Mānava** is the human-owner label;
Sutra suggests the thread connecting work; Dharma represents principled
architecture and engineering review; Karma represents intentional action; and
Vidya represents learning and evidence-based knowledge.

The initial operating roster consists of four core agents: **Sutra**, **Vidya**,
**Dharma**, and **Karma**. Together they cover coordination, research,
architecture and engineering review, and implementation.

| Role/avatar | Description |
| --- | --- |
| **Mānava (Ron)**<br><img src="assets/avatars/manava.png" width="96" alt="Mānava: four colored facets framing a small diamond-shaped aperture."> | Mānava labels the human-owner role; Ron retains final product, architecture, approval, and merge authority. This is a project metaphor, not a literal eye or a claim about Sanskrit or religious doctrine, and not a replacement for Ron's real name or account identity. |
| **Sutra**<br><img src="assets/avatars/sutra.png" width="96" alt="Sutra: a continuous teal thread weaving through four colored nodes."> | Calm and connective, Sutra coordinates workflow and GitHub work tracking: Sutra captures and refines requests as bounded Issues, then routes implementation only after Ron explicitly approves the scope in that Issue's comments. Sutra keeps progress visible through Issues and pull requests. Sutra does not make product or architecture decisions, implement application code, approve its own work, or merge pull requests. Its repository guidance is in `.github/agents/sutra.agent.md`. |
| **Dharma**<br><img src="assets/avatars/dharma.png" width="96" alt="Dharma: mirrored colored hexagons balanced around a central diamond and axis."> | Thoughtful and candid about tradeoffs, Dharma serves as the architecture and engineering review role without taking the human owner's approval authority. Its repository guidance is in `.github/agents/dharma.agent.md`. |
| **Karma**<br><img src="assets/avatars/karma.png" width="96" alt="Karma: four ascending colored steps linked by a rising teal path."> | Practical and iterative, Karma implements approved work as focused, tested changes without expanding its scope. Its repository guidance is in `.github/agents/karma.agent.md`. |
| **Vidya**<br><img src="assets/avatars/vidya.png" width="96" alt="Vidya: a teal magnifying glass and evidence diamonds above an open book."> | The advisory technical research specialist for bounded, task-relevant questions. Vidya uses current repository context and authoritative sources to return cited evidence and uncertainty, without implementing code or making decisions. Its repository guidance is in `.github/agents/vidya.agent.md`. |
| **Raksha**<br><img src="assets/avatars/raksha.png" width="96" alt="Raksha: a teal shield around a small checkmark diamond with four colored facets."> | The bounded candidate Code Quality Sentinel experiment. Raksha reports evidence of quality regressions and does not perform formal reviews, approve changes, or merge pull requests. Its repository guidance is in `.github/agents/raksha.agent.md`. |
| **Lekha**<br><img src="assets/avatars/lekha.png" width="96" alt="Lekha: an open geometric notebook with a teal connecting line through its pages."> | The bounded candidate Documentation Steward experiment. Lekha helps keep project guidance clear and current, but does not approve changes, perform formal reviews, or merge pull requests. Its repository guidance is in `.github/agents/lekha.agent.md`. |

Raksha and Lekha are preserved as **optional candidate specialist roles**. They
are not required participants in the initial lifecycle and should be activated
only through a separately approved scope when the repository demonstrates a
clear need for their responsibilities.

- **Vidya** is the advisory technical research specialist for bounded,
  task-relevant questions. Request it through explicit Copilot-orchestrated
  delegation; its repository guidance is in `.github/agents/vidya.agent.md`.
- An **independent QA/test role** is planned for future work, but does not
  exist yet. It is not part of this workflow update and has no agent
  implementation or repository guidance at this time.
- Additional candidate roles remain deferred from Issue #74. They have no
  manifest entries, avatar assets, or agent guidance in this experiment.

Reflection and learning are responsibilities of the existing roster rather
than new agents. Vidya gathers and verifies evidence, Lekha checks
documentation, Raksha checks quality and false positives, and Sutra
coordinates the pass and records accepted follow-up. Dharma interprets
architecture implications, Karma implements approved work, and Ron retains
priority and approval authority.

The original 512×512 role PNGs are kept at
`assets/avatars/{manava,sutra,dharma,karma,vidya}.png`; the adopted Issue #74
candidate assets are kept alongside them at `assets/avatars/{raksha,lekha}.png`.
`assets/avatars/manifest.json` maps each role to its stable path, useful alt
text, and concise description. The manifest includes the four core roles and
the optional candidate roles. See `assets/avatars/README.md` for provenance and
reuse status; do not make duplicate artwork for future use such as #13.

The approved Sutra header variants reuse `assets/avatars/sutra.png`: the dark
[GitHub/comment header](assets/headers/sutra-github-dark.svg) and the light
[Wiki/document header](assets/headers/sutra-wiki-light.svg). Their identity
text, accessibility metadata, review date, and usage record are kept in the
manifest.

Issue #98 adds matching dark GitHub/comment and light Wiki/document headers for
Dharma, Karma, Vidya, Raksha, and Lekha. The complete set of defined roles and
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
does not migrate existing documents without separate approval. Sutra's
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
- **GitHub comments:** start the comment body with the speaking role label,
  such as `**Karma** — implementation update.` Where practical, include the
  matching approved avatar using the manifest's exact alt text and a
  GitHub-supported HTML `<img src="..." width="96" alt="...">` element so it
  renders compactly. These are presentation cues only: GitHub continues to
  show the authenticated account as the comment author, and no agent-specific
  account is implied.

  Example (the account byline is GitHub UI, not part of the comment body):

  > GitHub author byline: `@breierron` (authenticated account)
  >
  > Comment body:
  > <img src="https://raw.githubusercontent.com/breierron/kriyastack/main/assets/headers/karma-github-dark.svg" width="600" alt="KARMA कर्म — Karma, lemma karman. Dictionary gloss: action, work, deed, function, duty, practice. A dark GitHub and comment header using the Karma role icon; project metaphor: ascending steps for approved implementation.">
  > **Karma** — implementation update.
  > Source: Issue #100. Status: current implementation snapshot.
  > Authority: approved scope only; Ron retains approval and merge authority.
  >
  > Square-avatar fallback:
  > <img src="https://raw.githubusercontent.com/breierron/kriyastack/main/assets/avatars/karma.png" width="96" alt="Karma: four ascending colored steps linked by a rising teal path.">

  Repository and Wiki documents should instead use the matching light
  `*-wiki-light.svg` header. For example, this README's role guidance uses the
  light Sutra header in [`docs/role-attribution.md`](docs/role-attribution.md),
  followed by readable provenance text. Headers supplement, rather than
  replace, the existing square avatars and text labels.

  A labelled comment identifies project-role content; it is not a formal
  GitHub review event, a separate account, or an approval. GitHub's
  authenticated account remains the author, and Ron retains final approval and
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

## Consuming application and transition context

The following section describes the retained workout prototype. It is not a
statement that workout behavior, local storage, GCP persistence, or deployment
is part of the Kriya Stack platform boundary.

This repository contains project guidance and a small skateboard browser
application. Open `index.html` directly in a browser to use it. The application
stores planned and completed activities separately in browser `localStorage`;
this storage choice is limited to the skateboard version. It can import run
activities from the `activities.csv` file in a downloaded Strava export.
Imports are additive and use the Strava activity ID to avoid adding the same
run again; imported dates and metrics remain local to the browser.

On Windows, run `cscript.exe //nologo tests\strava-import.test.js` to run the
focused CSV import tests.
Run `cscript.exe //nologo tests\vidya-agent.test.js` to validate the Vidya
custom-agent configuration and invocation guidance.
Run `cscript.exe //nologo tests\role-avatars.test.js` to validate the role
avatar mapping and PNG assets.
Run `cscript.exe //nologo tests\workout-calendar.test.js` to validate workout
date handling, backward compatibility, imported fields, calendar navigation,
and view switching.
Run `cscript.exe //nologo tests\workout-view.test.js` to validate the
presentation boundary between the Workouts view and app orchestration.
Run `cscript.exe //nologo tests\frontend-crud.test.js` to validate common
navigation, accessible page visibility, and local workout CRUD wiring.

The browser app supports optional planned dates and an editable actual date
when recording a completion. The Workouts section switches between a table and
a native month grid; the table shows 25 workouts per page while the calendar
and its Unscheduled workouts list remain complete. Undated records remain in
both views. Calendar dates use local date-only values
(`YYYY-MM-DD`), and imported Strava date text and metrics are retained.

In the calendar, Tab enters at the active date cell; Left/Right move one day,
Up/Down move one week, Home/End move to the first/last day of the week, and
Page Up/Page Down change month. Previous month and Next month are separate
buttons. Planned and Completed labels distinguish workout states in addition
to the visual border treatment.

The Workouts section is presentation-only code in `workout-view.js`: it owns
table pagination, the complete calendar and unscheduled views, view controls,
calendar keyboard behavior, and workout display formatting. `app.js` retains
service state, forms, and import orchestration; Plan, Record, and Import remain
in the direct-open page.

Run `cscript.exe //nologo tests\agent-presentation.test.js` to validate the
agent identity, comment, and handoff-snapshot presentation examples.
Run `cscript.exe //nologo tests\role-attribution.test.js` to validate the
canonical role-attribution and formal-review limitations guidance.
Run `cscript.exe //nologo tests\approval-gate.test.js` to validate the Issue
approval gate across repository and agent guidance.
Run `cscript.exe //nologo tests\skills.test.js` to validate repository-discovered
Copilot skill structure and lifecycle guidance.
Run `cscript.exe //nologo tests\security-guidance.test.js` to validate the
security-awareness findings, handoff statuses, and scope boundaries.

## Consuming-application GCP persistence prototype

This is application-specific transition context, not Kriya Stack platform
architecture. The details are retained for provenance and are not changed by
this documentation reframe.

Issue #37 adds exactly two persistence modes at the service boundary:
`local` (the existing browser Local Storage adapter) and `gcp` (the
Node-only adapter). The browser does not load the GCP helper and never receives
ADC credentials or client-delivered cloud configuration. The GCP adapter uses
only project `kriyastack-dev` and bucket `gs://kriyastack-dev-workouts`.

For local development, install the documented dependencies and authenticate
the Google Cloud CLI with user Application Default Credentials:

```text
gcloud auth application-default login
gcloud config set project kriyastack-dev
npm install
npm run test:gcp
```

Do not paste, copy, commit, or serve the ADC JSON file. Do not add it to
Local Storage, browser assets, logs, or test fixtures. The helper reads ADC
through the Google client library in the local Node process only. The helper
uses immutable date-partitioned Parquet parts, a manifest, and a
generation-checked `manifests/current.json`; cloud errors are returned to the
caller and never fall back to Local Storage.

Migration is deliberately explicit: create the JSON backup, validate and
preview it, choose duplicate handling (`skip` or `replace`), run the cloud
import, and perform read-back verification. A migration does not clear or
rewrite the Local Storage copy.

## License

No license has been selected. Do not assume that repository contents may be
copied, redistributed, or reused based on repository visibility alone.
