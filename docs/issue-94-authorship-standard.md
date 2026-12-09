# Signed authorship and provenance standard

![SUTRA सूत्र — thread / connecting line. A light Wiki and document header using the existing square Sutra icon.](../assets/headers/sutra-wiki-light.svg)

This is the Issue #94 repository-document pilot. It defines the reusable
provenance block for repository documents and Wiki pages without rewriting
earlier records.

## Standard

Place a role header near the beginning of a document, followed by a provenance
block. Keep the authenticated account and the project role distinct:

```text
**Role:** <project role> — <contribution type>
**Authenticated account:** <GitHub account shown by the hosting service>
**Date:** <ISO-8601 contribution or revision date>
**Contribution:** <what was made, reviewed, or changed>
**Public rationale:** <current, evidence-linked reason for this version>
**Craft and learning note:** <technique, tradeoff, what to notice, learning carried forward, and open edge>
**Sources:** <Issues, pull requests, repository paths, Wiki pages, or external references>
**Status:** <draft | proposal | advisory | historical | current guidance | published decision>
**Uncertainty and limits:** <unresolved questions, exclusions, and limitations>
**Authority:** <bounded role contribution; human approval and publication limits>
```

The craft and learning note is a concise public account of the work. It must
not claim to reveal private chain-of-thought or hidden reasoning. A material
revision adds a dated revision record with the previous and current guidance
contexts, what changed or stayed unchanged, why, evidence snapshot, revision
type, and remaining uncertainty. Preserve the prior record through Git history,
Wiki history, or an explicit revision section.

Role labels identify project-role content only. They are not separate GitHub
accounts, formal review events, or Ron's approval. Ron remains the human owner
with final product, architecture, approval, publication, and merge authority.

## Complete repository pilot

**Role:** Karma — implementation

**Authenticated account:** `@breierron` (the GitHub account shown by the
hosting service)

**Date:** 2026-12-08

**Contribution:** Added this reusable standard, the Sutra dark and light
header metadata/assets, and a read-only drift-check test for Issue #94.

**Public rationale:** Issue #94 is approved for a focused authorship/provenance
standard, Sutra headers, one repository/Wiki pilot, and read-only drift
guidance. This document makes the fields and authority boundaries concrete
without migrating prior documents.

**Craft and learning note:**

- **Contribution:** Turned the approved fields into a copyable document block.
- **Technique:** Kept the standard text-first, used the existing square icon,
  and made asset checks deterministic and read-only.
- **Why this shape:** A compact block is easy to reuse while preserving
  provenance, evidence, uncertainty, and authority distinctions.
- **What to notice:** The authenticated account is explicit, and the rationale
  is public evidence rather than hidden reasoning.
- **Learning carried forward:** Dated revision records preserve useful history
  better than silent document replacement.
- **Open edge:** Existing repository and Wiki records still need separate,
  explicitly approved migration decisions.

**Sources:** [Issue #94](https://github.com/breierron/kriyastack/issues/94),
[`docs/role-attribution.md`](role-attribution.md),
[`assets/avatars/manifest.json`](../assets/avatars/manifest.json), and the
existing Sutra icon at [`assets/avatars/sutra.png`](../assets/avatars/sutra.png).

**Status:** current guidance

**Uncertainty and limits:** The repository Wiki API was unavailable (404) when
this pilot was prepared, so no Wiki publication is claimed. The Wiki version
can use the same fields and the light header when a separately authorized
publication workflow is available. No prior documents were migrated.

**Authority:** Karma implemented Ron-approved Issue #94 scope. The role label
does not create an account or approval authority; Ron retains final approval,
publication, and merge authority.

## Revision record

**2026-12-08 — initial Issue #94 pilot:** New repository guidance and assets.
No historical document was overwritten. Future material revisions must retain
the prior record and identify whether the change is editorial, corrective,
advisory, or a new decision.

## Read-only drift check

Run the focused test from the repository root:

```text
cscript.exe //nologo tests\authorship-provenance.test.js
```

It compares the Sutra manifest metadata with both header SVGs, verifies the
existing square icon is referenced, checks the required accessible text and
document usage, and confirms the pilot preserves the no-chain-of-thought and
no-automatic-rewriting limits. It reports drift only; it does not create
new agents, rewrite assets, rewrite documents, or migrate prior records.
