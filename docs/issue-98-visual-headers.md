# Current-agent visual headers

![SUTRA सूत्र — thread / connecting line. A light Wiki and document header using the existing square Sutra icon.](../assets/headers/sutra-wiki-light.svg)

This document records the current wide header set and the rules for using it
on GitHub comments and repository or Wiki documents.

**Role:** Karma — implementation

**Authenticated account:** `@breierron` (the GitHub account shown by the
hosting service)

**Date:** 2026-12-07

**Contribution:** Added the five remaining dark GitHub/comment and light
Wiki/document header pairs for the six current Kriya Stack roles, and extended
the identity manifest additively.

**Public rationale:** Issue #98 asks for a complete, reviewable header set that
reuses the approved square icons, separates dictionary meaning from project
metaphor, and preserves the existing Sutra headers from #95.

**Craft and learning note:** Each header keeps the same restrained 1200×180
composition: the canonical square icon, role name, exact Devanāgarī form,
IAST where useful, a short dictionary gloss, and a concise project metaphor.
Dark and light surfaces change contrast, not role authority or identity.

**Sources:** Issue [#98](https://github.com/breierron/kriyastack/issues/98),
PR [#95](https://github.com/breierron/kriyastack/pull/95), the Vidya research
brief referenced by #98, the dictionary sources listed in that Issue,
[`assets/avatars/manifest.json`](../assets/avatars/manifest.json), and
[`docs/role-attribution.md`](role-attribution.md). Sources were reviewed
2026-12-07.

**Status:** current guidance; asset version `1.0`

**Uncertainty and limits:** The dictionary glosses are bounded source notes,
not universal translations or claims of religious authority. The project
metaphors are contemporary Kriya Stack descriptions, not definitions of
Sanskrit terms. No qualified Sanskritist or native-language reviewer was
available in this implementation environment, so pronunciation and cultural
validation remain a publication limitation for human review.

**Authority:** Karma implemented Ron-approved Issue #98 scope. The authenticated
GitHub account remains the author of record; headers do not create separate
accounts, consciousness, private feelings, religious authority, approval,
formal review, or merge authority. Ron retains final product, architecture,
publication, approval, and merge authority.

## Header set

Every current role has two variants. The canonical square icon remains the
stable identity anchor; the wide header is a surface-specific presentation.
The manifest is backward-compatible for consumers of `label`, `asset`, `alt`,
and `description`.

| Role | Devanāgarī / IAST | Dictionary gloss | Project metaphor | Dark | Light |
| --- | --- | --- | --- | --- | --- |
| Mānava | — | abstract human-owner role | Discernment and human judgment without depicting a literal person. | [GitHub](../assets/headers/manava-github-dark.svg) | [Wiki](../assets/headers/manava-wiki-light.svg) |
| Sutra | सूत्र / Sūtra | thread, cord; concise rule or framework | Connects guidance, evidence, and workflow into a usable thread. | [GitHub](../assets/headers/sutra-github-dark.svg) | [Wiki](../assets/headers/sutra-wiki-light.svg) |
| Dharma | धर्म / Dharma | order, rule, duty, virtue, justice; essential quality | A balanced axis for principled review. | [GitHub](../assets/headers/dharma-github-dark.svg) | [Wiki](../assets/headers/dharma-wiki-light.svg) |
| Karma | कर्म / Karma (lemma karman) | action, work, deed, function, duty, practice | Ascending steps turn approved intent into tested work. | [GitHub](../assets/headers/karma-github-dark.svg) | [Wiki](../assets/headers/karma-wiki-light.svg) |
| Vidya | विद्या / Vidyā | knowledge, learning, science | A lens and open book connect learning with checked evidence. | [GitHub](../assets/headers/vidya-github-dark.svg) | [Wiki](../assets/headers/vidya-wiki-light.svg) |
| Raksha | रक्षा / Rakṣā | protection, preservation, guarding, care | A shield marks quality boundaries without promising security. | [GitHub](../assets/headers/raksha-github-dark.svg) | [Wiki](../assets/headers/raksha-wiki-light.svg) |
| Lekha | लेखा / Lekhā | line, stroke, writing, delineation, mark | Open pages and lines make guidance traceable and navigable. | [GitHub](../assets/headers/lekha-github-dark.svg) | [Wiki](../assets/headers/lekha-wiki-light.svg) |

## Stable and evolving visual vocabulary

Stable traits are the square icon, readable role label, exact script form,
surface contrast, accessible title/description, and bounded role metaphor.
Evolving traits may include restrained geometry, color, spacing, posture, or
supporting typography when a reviewed version remains recognizable and does
not imply human identity or authority. The current header assets are version
`1.0`; material changes should preserve the prior path and record a new
version, rationale, source/review date, status, and usage.

The existing Sutra headers remain unchanged and discoverable. No unrelated
documents were migrated.

## Read-only consistency drift path

The consistency path remains a proposal and read-only path, not an agent or
automatic drift correction. A separately approved checker could inspect one
repository snapshot and compare:

- SVG title, description, metadata, icon path, role text, script, gloss, and
  metaphor with the manifest;
- source/review date, asset version, status, and documented usage;
- role guidance and authority boundaries in `docs/role-attribution.md`; and
- historical versions and the existing Sutra record.

It would report paths, mismatch category, uncertainty, and possible false
positives, then say **needs human decision**. It must stop on malformed
metadata, missing inputs, ambiguous role/version mapping, or unexpected asset
format. It must never redraw, replace, publish, approve, retire, merge, or
rewrite anything.

## Security status

This documentation/assets-only change leaves all three Initial Security Review
findings **unaffected**:

1. Unencrypted browser `localStorage` workout and Strava-derived data:
   unaffected.
2. Independently unauthenticated GCP snapshot integrity metadata: unaffected.
3. Runtime-dependent ADC permissions: unaffected.

Remediation remains outside this Issue and requires separate approval.

## Revision record

**2026-12-09 — Mānava header addition:** Added the abstract human-owner
header pair and manifest metadata for consistent role presentation. The
authenticated account, approval, publication, and merge boundaries remain
separate from the project-role artwork.
