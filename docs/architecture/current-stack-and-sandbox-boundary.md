![KARMA कर्म — Karma, lemma karman. Dictionary gloss: action, work, deed, function, duty, practice. A light Wiki and document header using the Karma role icon; project metaphor: ascending steps for approved implementation.](../../assets/headers/karma-wiki-light.svg)

# Kriya Stack and Consuming Project Boundary


## Decision summary

Kriya Stack is the reusable engineering platform for disciplined, reviewable
software work. It owns project guidance, agent roles, GitHub-centered workflow,
approval and review boundaries, knowledge and provenance records, and
security-awareness guidance.

A consuming project uses the guidance it needs without becoming part of
Kriya Stack or transferring its data or product authority to this repository.

> **Role:** Karma — implementation
> **Authenticated account:** @breierron
> **Date:** 2026-12-13
> **Contribution:** Removed retired experiment steps from the current boundary guidance under Issue #184.
> **Public rationale:** New projects need a clear ownership boundary and a path to their own first task.
> **Craft and learning note:** Kept the shared responsibilities and consumption safeguards while separating the old delivery plan from current instructions.
> **Provenance:** The original Karma decision, dated 2026-12-09, and its sources are preserved in the prior revision linked below.
> **Sources:** [Issue #184](https://github.com/breierron/kriyastack/issues/184), [Issue #114](https://github.com/breierron/kriyastack/issues/114), [role-attribution guidance](../role-attribution.md)
> **Status:** Current repository architecture decision
> **Uncertainty and limits:** Each consuming project's design and any adoption contract are separate decisions.
> **Authority:** Karma implemented Mānava-approved scope; this document does not authorize repository creation, application implementation, plugin hosting, credentials, infrastructure, or security remediation.
> **Scope:** Ownership boundary between Kriya Stack and consuming projects
> **Recorded:** 2026-12-09; guidance revised 2026-12-13
> **Related Issues:** [#114](https://github.com/breierron/kriyastack/issues/114), [#184](https://github.com/breierron/kriyastack/issues/184)
> **Boundary:** This document records the current architecture and ownership boundary; it does not create agents, automation, repositories, runtime behavior, infrastructure, or security changes.
> **Initial Security Review:** The historical [browser storage, GCP snapshot integrity, and ADC permission findings](https://github.com/breierron/kriyastack/wiki/51-Kriya-Stack-Security-Review-Initial-2026-12-07) are unaffected. Follow the [security checkpoint](../../README.md#security-boundaries-for-future-work) when relevant.
> **Owner:** Mānava
> **Reviewers:** Dharma / Vidyā / Sūtra / Lekha / Raksha
> **Review cadence:** When the platform boundary, consumption contract, or ownership changes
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

## Consuming project responsibilities

A consuming project owns its product roadmap, interface and domain behavior,
data, tests, local documentation, runtime configuration, persistence,
integrations, and deployment.

## Consumption boundary

Reading and using the workflow does not require adopting a guidance contract
or installing an integration. Where a project adopts a documented Kriya Stack
contract and guidance reference, consumption must remain:

- reproducible from a clean checkout;
- limited to declared guidance and contract paths;
- explicit about the source reference and compatibility expectations; and
- fail-closed when required guidance is absent, malformed, incompatible, or
  unavailable.

This document does not create a plugin host, package, service, runtime
integration, or automatic monitoring path.

## Authority and delivery boundaries

When using the Kriya Stack workflow, apply it in the repository that owns the
work:

1. Define the intended outcome and acceptance criteria in the relevant Issue.
2. Research and specialist review may happen before approval.
3. Use the [Issue approval gate](../../README.md#issue-approval-gate) before
   starting implementation or making another consequential write.
4. Route implementation through a pull request with relevant validation and
   Dharma review.
5. Mānava retains final product, architecture, publication, approval, and merge
   authority.

Adopting guidance does not let a project approve its own work, change
Kriya Stack policy, bypass review, or gain GitHub, repository, credential,
filesystem, or network authority. To begin, use the [first-task path](../../README.md#start-with-your-first-task)
for an actual need in the consuming project.

## Historical references

- [Original boundary decision and sources](https://github.com/breierron/kriyastack/blob/c9270763953104a7b3e549b00ccfa86961729597/docs/architecture/current-stack-and-sandbox-boundary.md)
  — preserved revision, including the former sandbox plans. The
  [roadmap Issue #116](https://github.com/breierron/kriyastack/issues/116)
  was closed as not planned.
- [Wiki page 31](https://github.com/breierron/kriyastack/wiki/31-Kriya-Stack-Architecture-Target-Stack-Boundary)
  — superseded proposal, not current architecture.
- [Optional application history](../../README.md#optional-history)
  — retired implementation and its removal.
