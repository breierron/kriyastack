![KARMA कर्म — Karma, lemma karman. Dictionary gloss: action, work, deed, function, duty, practice. A light Wiki and document header using the Karma role icon; project metaphor: ascending steps for approved implementation.](../../assets/headers/karma-wiki-light.svg)

# Current Kriya Stack and Sandbox Boundary


## Decision summary

Kriya Stack is the reusable engineering platform for disciplined, reviewable
software work. It owns project guidance, agent roles, GitHub-centered workflow,
approval and review boundaries, knowledge and provenance records, and
security-awareness guidance.

The Trivia Game Sandbox is a separate, small, non-production consuming
application. It will own its browser interface, trivia behavior, application
tests, local documentation, and runtime concerns. It may consume Kriya Stack
guidance through a documented, reproducible reference, but it does not become
part of Kriya Stack and does not transfer application data or product
authority to this repository.

> **Role:** Karma — implementation
> **Authenticated account:** @breierron
> **Date:** 2026-12-09
> **Contribution:** Recorded the current Kriya Stack architecture and the boundary for a separate Trivia Game Sandbox.
> **Public rationale:** Replace the proposal-only target-stack record with a current, reviewable repository decision while keeping application implementation separate.
> **Craft and learning note:** Separated current platform responsibilities from the planned consumer application and retained unresolved contract, repository, and implementation decisions as open work.
> **Provenance:** Current decision prepared under approved Issue #114; historical proposal and source records remain linked below.
> **Sources:** [Issue #114](https://github.com/breierron/kriyastack/issues/114), [Issue #53](https://github.com/breierron/kriyastack/issues/53), [Issue #73](https://github.com/breierron/kriyastack/issues/73), [Issue #81](https://github.com/breierron/kriyastack/issues/81), [Issue #82](https://github.com/breierron/kriyastack/issues/82), [Issue #83](https://github.com/breierron/kriyastack/issues/83), [Wiki page 31](https://github.com/breierron/kriyastack/wiki/31-Kriya-Stack-Architecture-Target-Stack-Boundary), [role-attribution guidance](../role-attribution.md)
> **Status:** Current repository architecture decision
> **Uncertainty and limits:** The separate sandbox repository, its application architecture, and its consumption contract are not created or authorized by this document.
> **Authority:** Karma implemented Mānava-approved scope; this document does not authorize repository creation, application implementation, plugin hosting, credentials, infrastructure, or security remediation.
> **Scope:** Kriya Stack platform boundary and separate Trivia Game Sandbox boundary
> **Recorded:** 2026-12-09
> **Related Issues:** [#114](https://github.com/breierron/kriyastack/issues/114), [#116](https://github.com/breierron/kriyastack/issues/116), [#122](https://github.com/breierron/kriyastack/issues/122), [#53](https://github.com/breierron/kriyastack/issues/53), [#73](https://github.com/breierron/kriyastack/issues/73)
> **Boundary:** This document records the current architecture and ownership boundary; it does not create agents, automation, repositories, runtime behavior, infrastructure, or security changes.
> **Initial Security Review:** [Initial Security Review record](https://github.com/breierron/kriyastack/wiki/51-Kriya-Stack-Security-Review-Initial-2026-12-07)
> - Browser `localStorage` contains unencrypted personal workout and Strava-derived data — **unaffected**.
> - GCP snapshot integrity metadata is not independently authenticated — **unaffected**.
> - ADC permissions depend on the runtime environment and are not independently constrained by application code — **unaffected**.
> **Owner:** Mānava
> **Reviewers:** Dharma / Vidyā / Sūtra / Lekha / Raksha
> **Review cadence:** When the platform boundary, sandbox contract, or ownership changes
> **Authority:** Mānava retains final product, architecture, publication, approval, and merge authority

## Kriya Stack responsibilities

Kriya Stack owns:

- repository guidance in `README.md`, `docs/`, `.github/agents/`, and
  `.github/skills/`;
- GitHub Issues, pull requests, approval gates, specialist review, and human
  merge authority;
- agent role definitions, attribution, lifecycle guidance, and handoff rules;
- durable architecture, workflow, knowledge, provenance, and
  security-awareness records; and
- shared guidance and validation patterns that a consuming repository may
  explicitly adopt.

Kriya Stack does not own a consuming application's screens, game or workout
domain rules, application data, persistence, deployment, or product roadmap.

## Sandbox responsibilities

The separate `kriyastack-sandbox` repository will own:

- the intentionally small browser Trivia Game Sandbox;
- game screens, accessibility, interaction, and game rules;
- application fixtures, tests, and local consumer documentation;
- application runtime configuration and any later deployment decisions; and
- application-specific failures, data, and recovery behavior.

The initial sandbox is not a production service, general game platform,
account system, multiplayer service, analytics system, or replacement for the
workout prototype. No workout code is to be moved or copied into it.

## Consumption boundary

The sandbox may consume a minimal, explicitly documented Kriya Stack contract
and guidance reference. Consumption must remain:

- reproducible from a clean checkout;
- limited to declared guidance and contract paths;
- explicit about the source reference and compatibility expectations; and
- fail-closed when required guidance is absent, malformed, incompatible, or
  unavailable.

The exact contract, immutable reference policy, and validation fixture remain
separate decisions covered by [Issue #56](https://github.com/breierron/kriyastack/issues/56),
[Issue #81](https://github.com/breierron/kriyastack/issues/81), and
[Issue #83](https://github.com/breierron/kriyastack/issues/83). Issue #130's
approved proposal recommends a vendored, immutable guidance snapshot with a
JSON manifest, Markdown payload, and small offline validator as the first
manual experiment. See the [Consuming Repository Extension
Model](consuming-repository-extension-model.md). This document does not create
a plugin host, package, service, runtime integration, or automatic monitoring
path.

## Authority and delivery boundaries

The existing human-controlled workflow applies to both repositories:

1. Define the intended outcome and acceptance criteria in the relevant Issue.
2. Research and specialist review may happen before approval.
3. Verify Mānava's explicit approval on that same Issue before implementation,
   publication, repository creation, or another consequential write.
4. Route implementation through a pull request with relevant validation and
   Dharma review.
5. Mānava retains final product, architecture, publication, approval, and merge
   authority.

The sandbox may consume guidance, but it cannot approve its own work, change
Kriya Stack policy, bypass review, or gain GitHub, repository, credential,
filesystem, or network authority merely because it consumes a reference.

## Historical application context

The former workout application, Strava, browser-storage, GCP, persistence, and
deployment details remain available in the Wiki application-history and
security records. Its runtime files and tests were removed from this
repository under [Issue #122](https://github.com/breierron/kriyastack/issues/122).
Those historical details do not define the Kriya Stack architecture and are
not redesigned by this decision.

## Open decisions and next gates

The following work remains separate and requires its own current Issue scope
and approval where applicable:

- review and archive or relabel stale Wiki planning records under [Issue #115](https://github.com/breierron/kriyastack/issues/115);
- publish the fresh Trivia Game Sandbox roadmap under [Issue #116](https://github.com/breierron/kriyastack/issues/116);
- decide the sandbox repository owner, visibility, default branch, and initial
  contents;
- settle the minimal consumption contract, immutable reference, compatibility
  rules, and validation cases;
- run the manual consumption and dreaming-agent experiment described in the
  [Consuming Repository Extension Model](consuming-repository-extension-model.md);
- define and approve the sandbox application architecture and acceptance
  criteria; and
- decide any later plugin, distribution, deployment, credential, or
  infrastructure work.

The next implementation target is the smallest approved sandbox slice, not a
general platform or a production application.

## Historical relationship

[Wiki page 31](https://github.com/breierron/kriyastack/wiki/31-Kriya-Stack-Architecture-Target-Stack-Boundary)
and [Issue #53](https://github.com/breierron/kriyastack/issues/53) remain
historical proposal records. This document records the current Kriya Stack and
sandbox boundary without rewriting or deleting those records. Later Wiki
archival or navigation changes are tracked separately and must preserve their
dates, status, and provenance.
