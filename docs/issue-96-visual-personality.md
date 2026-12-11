# Sūtra visual-personality study and identity drift proposal

![SŪTRA सूत्र — thread / connecting line. A light Wiki and document header using the Sūtra thread icon.](../assets/headers/sutra-wiki-light.svg)

This proposal explains how the project can evolve role visuals without
changing role authority or silently replacing approved assets.

**Role:** Karma — implementation

**Authenticated account:** `@breierron` (the GitHub account shown by the
hosting service)

**Date:** 2026-12-07

**Contribution:** Defined the first visual-personality study for Sutra,
extended the identity manifest with reviewable metadata, and documented a
read-only consistency drift-check proposal.

**Public rationale:** Issue #96 asks for a small, human-readable path for
evolving agent visuals without changing role authority or silently replacing
assets.

**Craft and learning note:** The design starts with the existing square icon,
separates stable identity from experimental traits, and makes each concept
versioned and reviewable before an image is created. The open edge is whether
later studies add enough recognition to justify new assets.

**Sources:** [Issue #96](https://github.com/breierron/kriyastack/issues/96),
[#95](https://github.com/breierron/kriyastack/pull/95),
[`assets/avatars/manifest.json`](../assets/avatars/manifest.json),
[`docs/role-attribution.md`](role-attribution.md), and the Monier-Williams
entry for [सूत्र / sūtra](https://sanskrit.uohyd.ac.in/SKT/MW/301.html)
(accessed and reviewed 2026-12-07).

**Status:** proposal and current Sūtra guidance

**Uncertainty and limits:** No new image, agent, automation, image generator,
or automatic rewrite is created here. The dictionary source supports the
literal “thread, string, line” gloss; it does not establish a religious,
cultural, or personality claim. Devanagari is retained as a sourced name form,
not as a claim of ownership or authenticity.

**Authority:** Karma implemented the Ron-approved Issue #96 scope. Visual
concepts remain proposals. Ron retains product, architecture, approval,
publication, and merge authority.

<a name="1-sutra-visual-personality-study"></a>

## 1. Sūtra visual-personality study

“Facial personality” here means a consistent, human-readable visual character
expressed through geometry, expression, color, posture, symbolism, and
composition. It does **not** mean that an agent is a human person or has
private feelings.

### Stable traits

These traits should remain recognizable across versions and surfaces:

- **Thread motif:** a continuous teal path connects distinct colored nodes.
- **Connection over performance:** open geometry and clear spacing suggest
  coordination, not command or status.
- **Calm legibility:** a restrained composition works at small sizes and does
  not depend on a facial likeness.
- **Role boundary:** the visual can identify Sūtra's coordinating role, but
  cannot imply approval, architecture authority, formal review, or merge power.
- **Canonical anchor:** `assets/avatars/sutra.png` remains the stable square
  icon unless a separately approved change says otherwise.

### Evolving traits

Later, explicitly reviewed concepts may explore:

- subtle geometry, posture, expression, or composition that makes the role more
  memorable without becoming a human impersonation;
- accessible color and typographic variations for a specific surface; and
- contextual headers or illustrations that point back to the canonical square
  icon.

Evolution must preserve the stable traits, the alt-text meaning, the role's
authority boundaries, and the history of prior versions.

### Version sequence

This Issue deliberately stops before image creation:

| Version | Status | Intent |
| --- | --- | --- |
| `1.0` | Current | Existing 512×512 square Sūtra icon and the #95 dark/light headers. |
| `1.1-concept` | Proposal; no asset | Study a restrained thread-and-node character treatment while retaining `1.0` as the canonical icon. |
| `1.2+` | Deferred | Only a separately approved concept may become an asset, with rationale, review date, accessible text, and preserved history. |

The manifest records this sequence without inventing future images. The #95
header files are preserved unchanged and continue to reuse the square icon.

### Prohibited misleading signals

Do not use photorealistic human likeness, claims of consciousness or private
emotion, cultural or religious authority, rank, official account identity,
approval, formal review, architecture decision, merge authority, or hidden
system access as visual shorthand. Do not silently overwrite, auto-generate,
auto-publish, or automatically replace an image.

## 2. Identity and language notes

The manifest records:

- Latin label: **Sūtra**;
- Devanagari form: **सूत्र**;
- transliteration: **sūtra**;
- working meaning: **thread / connecting line**; and
- inspiration: a thread connecting evidence, people, and decisions.

The external linguistic source is the Monier-Williams Sanskrit-English
Dictionary entry for सूत्र, reviewed 2026-12-07. The repository uses the
limited dictionary gloss as inspiration only. It does not claim that the
project role is a literal translation, religious teaching, or representative
of a living community. Any future change to the name or meaning needs a dated
source and human review.

## 3. Identity manifest expectations

`assets/avatars/manifest.json` remains backward-compatible: existing consumers
can continue reading `manifest.roles[role].label`, `asset`, `alt`, and
`description`. The additive `identityModel` and Sūtra `visualPersonality`
metadata define a path for future entries.

Each future visual entry should keep, at minimum:

| Field | Purpose |
| --- | --- |
| `role` / `label` | Stable project-role key and display label |
| `scriptName` / `meaning` / `inspiration` | Sourced language and bounded creative context |
| `asset` / `assetVersion` | Stable path and explicit version; `null` for a concept |
| `alt` | Human-readable accessible description |
| `status` / `changeRationale` | Current, proposal, retired, and why the version exists |
| `sourceReviewed` | Date the linguistic/visual source notes were checked |

Versions are append-oriented: keep prior metadata discoverable, record a
reason for change, and never represent a concept as a current asset.

## 4. Read-only consistency drift-check proposal

The consistency checker is a proposal, not an agent or automation in this PR.
If separately approved, a bounded checker could report identity drift without
changing anything.

### Inputs

- role keys, labels, Devanagari forms, meanings, inspiration, versions, status,
  alt text, and source-review dates in `assets/avatars/manifest.json`;
- referenced avatar/header paths and their accessible text;
- role guidance and canonical authority limits in
  `docs/role-attribution.md`; and
- documented version history and change rationales in visual-personality
  documents.

### Outputs

A deterministic, read-only report containing the checked revision, evidence
paths, mismatch category, severity suggestion, and uncertainty. Categories
include missing metadata, broken paths, stale usage, inconsistent alt text,
role/authority wording drift, and a concept incorrectly marked current.
The report must say “needs human decision”; it is not a review, approval, or
rewrite.

### Stopping conditions

Stop after one repository snapshot and a bounded set of declared files.
Stop on malformed JSON, missing required inputs, ambiguous role/version
mapping, or an unexpected asset format; report the condition rather than
guessing. Never fetch, generate, publish, replace, retire, or migrate assets
or documents.

### False positives

Report evidence and uncertainty separately. A deliberate historical reference,
surface-specific alt text, a proposal with `asset: null`, or a documented
exception is not automatically a defect. The checker should point to the
source line and let a human mark an item intentional, revise metadata, or
open a separate approved Issue. It must not suppress a mismatch merely to
produce a clean result.

### Human decision points

Humans decide whether to accept a concept, change an asset, revise language,
retire a version, or open follow-up work. Ron retains approval and merge
authority; Dharma remains the architecture/engineering reviewer; Sūtra
coordinates; Karma may implement approved changes. The checker would not replace
any of those roles.

Visual identity drift is distinct from documentation drift, code-quality
reporting, architecture review, and a formal GitHub review. A labelled role
report remains advisory evidence.

**Recommendation:** adopt this Sūtra study and manifest shape as current
guidance, defer new images until a later approved concept is selected, and
defer implementation until its bounded read-only contract is separately
approved.
