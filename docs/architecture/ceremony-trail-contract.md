![SUTRA सूत्र — thread / connecting line. A light Wiki and document header using the existing square Sutra icon.](../../assets/headers/sutra-wiki-light.svg)

# Kriya-Local Standup Trail Contract

> **Role:** Karma — implementation
> **Authenticated account:** @breierron
> **Date:** 2026-12-10
> **Contribution:** Implemented the Kriya-local standup-trail contract and offline fixture validator under approved Issue #133.
> **Sources:** [Issue #132](https://github.com/breierron/kriyastack/issues/132), [Issue #133](https://github.com/breierron/kriyastack/issues/133), the private #132 pilot trails and reflection
> **Status:** Current Kriya-local guidance
> **Uncertainty and limits:** This format is standup-focused and is not a consumer-repository contract, universal ceremony schema, reflection engine, or publication workflow.
> **Authority:** Mānava retains final product, architecture, approval, publication, and merge authority.

## Purpose

This contract preserves a Kriya-local, human-invoked standup snapshot for later
review or private reflection. The raw record is evidence, not policy or a
second project-management system.

The implementation is intentionally local and offline:

```powershell
node .kriya\validate-ceremony-trail.mjs .kriya\fixtures\ceremony-trail\valid-standup.json
node .kriya\test-ceremony-trail.mjs
```

## Required record concepts

| Field group | Requirement | Evidence or reason |
| --- | --- | --- |
| `contractVersion`, `runId`, `snapshotAt` | Required | Pilot trails use run identity and snapshot time. |
| `scope` with explicit Issue IDs | Required | The corrected pilot scope is `[130, 132]`. |
| `invocation` and `readOnly` | Required | The pilot is human-invoked and read-only. |
| `participants` and role reports | Required | The second run collected four role reports. |
| `roleStatus` and `blockedAction` | Required when applicable | Reflection separated role status from blocked action. |
| `carryover` with prior run reference | Required when a prior run exists | Carryover must be mechanically linked. |
| `sources` with run ID, reference, and SHA-256 | Required | Dispositions and corrections must resolve to declared immutable source pairs. |
| `evidence` with source, timestamp, and hash/immutable ID | Required for material claims | Reflection requires auditable provenance. |
| `unknowns` | Required when evidence is unavailable | The pilot avoids inferring activity from silence. |
| `proposals`, `decisions`, and `humanDisposition` | Required and distinct | Proposals cannot become authorization. |
| `privacyReview` | Required | Private input needs explicit exclusions and uncertainty. |
| `correction` linked to immutable source | Optional, required for corrections | Raw snapshots remain unchanged. |

Deferred fields include universal ceremony taxonomy, generalized extensibility,
consumer-repository compatibility, retention policy, publication workflow,
identity federation, and fields not observed or required by this pilot.

The validator checks representation only. It does not grant authority, approve
work, publish records, or make decisions.

## Authority and corrections

Raw trails are immutable. Later human disposition is derived metadata that must
identify the source run, source hash, authenticated authority, and timestamp.
Those source pairs must match the declared `sources` table. Proposals cannot
validate as decisions or authorization. Contradictory known values require an
explicit linked correction with a superseded and effective value; `unknown`
does not conflict with a known value.

Private references use bundle-relative paths and hashes rather than exposing
absolute session paths or private content.

The validator rejects two known values with the same `evidenceKey` unless a
linked correction names the superseded source. `unknown` does not conflict with
a known value.

## Explicit limits

This contract does not define other ceremony types, Trivia consumption, a
cross-repository schema, reflection automation, a database, service, scheduler,
plugin, dashboard, Wiki publication, or automatic Issue creation. Any such
extension requires a separate approved Issue.
