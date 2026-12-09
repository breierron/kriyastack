![KARMA कर्म — Karma, lemma karman. Dictionary gloss: action, work, deed, function, duty, practice. A light Wiki and document header using the Karma role icon; project metaphor: ascending steps for approved implementation.](../assets/headers/karma-wiki-light.svg)

# Issue #122 Retired Prototype Deletion Record

This record lists the retired workout prototype files that were removed and
the evidence that the platform guidance and historical records remain.

> **Role:** Karma — implementation
> **Authenticated account:** @breierron
> **Date:** 2026-12-09
> **Contribution:** Recorded the final deletion manifest and validation evidence for the retired workout prototype cleanup.
> **Public rationale:** Remove dead application runtime and test files while keeping Kriya Stack guidance and historical records available.
> **Craft and learning note:** Separated removable runtime artifacts from preserved platform tests, architecture guidance, Wiki history, and security-awareness records; validation limitations remain explicit.
> **Provenance:** Approved Issue [#122](https://github.com/breierron/kriyastack/issues/122), implementation PR [#123](https://github.com/breierron/kriyastack/pull/123), commit `38cf83a`
> **Sources:** [Issue #122](https://github.com/breierron/kriyastack/issues/122), [PR #123](https://github.com/breierron/kriyastack/pull/123), [current architecture](architecture/current-stack-and-sandbox-boundary.md), [role-attribution guidance](role-attribution.md)
> **Status:** Current deletion record
> **Uncertainty and limits:** The former application remains available only through preserved Wiki and decision records; no application runtime is retained in this repository.
> **Authority:** Karma implemented Ron-approved scope; this record does not authorize application replacement, security remediation, infrastructure, or sandbox implementation.
> **Scope:** Retired workout/Strava/GCP prototype runtime and directly dependent tests
> **Recorded:** 2026-12-09
> **Related Issues:** [#122](https://github.com/breierron/kriyastack/issues/122), [#114](https://github.com/breierron/kriyastack/issues/114)
> **Boundary:** This record documents deletion evidence only; it does not change Kriya Stack architecture or application-history records.
> **Initial Security Review:** [Initial Security Review record](https://github.com/breierron/kriyastack/wiki/51-Kriya-Stack-Security-Review-Initial-2026-12-07)
> - Browser `localStorage` contains unencrypted personal workout and Strava-derived data — **unaffected**.
> - GCP snapshot integrity metadata is not independently authenticated — **unaffected**.
> - ADC permissions depend on the runtime environment and are not independently constrained by application code — **unaffected**.
> **Owner:** Ron
> **Reviewers:** Dharma / Ron
> **Review cadence:** When historical application ownership or retained references change
> **Authority:** Ron retains final product, architecture, publication, approval, and merge authority

## Final deletion manifest

### Retired application runtime

- `app.js`
- `gcp-persistence-helper.js`
- `gcp-persistence.js`
- `index.html`
- `migration.js`
- `package.json`
- `snapshot.js`
- `strava-import.js`
- `styles.css`
- `workout-calendar.js`
- `workout-record.js`
- `workout-service.js`
- `workout-view.js`

### Directly dependent prototype tests

- `tests/frontend-crud.test.js`
- `tests/gcp-persistence.test.js`
- `tests/strava-import.test.js`
- `tests/workout-calendar.test.js`
- `tests/workout-service.test.html`
- `tests/workout-service.test.js`
- `tests/workout-view.test.js`

## Preserved records and validation

The Wiki application-history pages, the Initial Security Review, current
architecture and process documents, agent guidance, lifecycle skills, and
platform validation tests remain in place. README and current architecture
references now describe the former application as historical context rather
than a current runtime.

Validation performed for PR #123:

- `git diff --check` passed.
- Repository search found no remaining current references to deleted runtime
  files or deleted prototype test commands.
- Eight remaining platform checks passed: agent presentation, approval gate,
  authorship/provenance, candidate agents, retrospective decision record, role
  avatars, visual headers, and visual personality.
- Four pre-existing guidance-drift checks still fail:
  `role-attribution.test.js`, `security-guidance.test.js`,
  `skills.test.js`, and `vidya-agent.test.js`.
- `docs-migration.test.js` could not run because the Node runtime was
  unavailable; the available Windows `cscript.exe` runtime does not support
  its Node module syntax.

No Wiki history, historical Issues, comments, credentials, infrastructure,
browser storage, GCP integrity behavior, or ADC/runtime permissions were
changed.
