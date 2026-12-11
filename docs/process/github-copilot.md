![KARMA कर्म — Karma, lemma karman. Dictionary gloss: action, work, deed, function, duty, practice. A light Wiki and document header using the Karma role icon; project metaphor: ascending steps for approved implementation.](../../assets/headers/karma-wiki-light.svg)

# GitHub and Copilot


Kriya Stack uses GitHub and Copilot as a platform for creating software.
GitHub is the system of record for consequential work. Copilot and its agents
are bounded collaborators that inspect context, refine work, research,
implement approved changes, and prepare reviews.

> **Role:** Karma — implementation
> **Authenticated account:** @breierron
> **Date:** 2026-12-09
> **Contribution:** Migrated the durable GitHub and Copilot platform practices from Wiki page 14 into this repository document.
> **Public rationale:** Make traceability, role boundaries, and delivery authority available in the repository without changing platform configuration.
> **Craft and learning note:** Kept platform capabilities separate from local authority rules and marked changing product behavior as contextual so the guidance remains readable and revisable.
> **Sources:** Wiki source `14-Kriya-Stack-Engineering-Principles-GitHub-Copilot` ([Issue #161](https://github.com/breierron/kriyastack/issues/161)), [Issue #106](https://github.com/breierron/kriyastack/issues/106), [Issue #67](https://github.com/breierron/kriyastack/issues/67), [Issue #77](https://github.com/breierron/kriyastack/issues/77), [role-attribution guidance](../role-attribution.md)
> **Status:** Current repository guidance
> **Uncertainty and limits:** GitHub and Copilot capabilities and plan availability change over time; recheck current product behavior before relying on it.
> **Authority:** Karma implemented Mānava-approved scope; this document does not configure GitHub/Copilot or replace Mānava's human approval and merge authority.
> **Scope:** GitHub and Copilot platform practices
> **Recorded:** 2026-12-09
> **Related Issues:** [#106](https://github.com/breierron/kriyastack/issues/106), [#67](https://github.com/breierron/kriyastack/issues/67), [#77](https://github.com/breierron/kriyastack/issues/77)
> **Boundary:** This document records local delivery guidance only; it does not configure GitHub/Copilot, create agents or automation, or authorize implementation or merge.
> **Initial Security Review:** [Initial Security Review record](https://github.com/breierron/kriyastack/wiki/51-Kriya-Stack-Security-Review-Initial-2026-12-07)
> - Browser `localStorage` contains unencrypted personal workout and Strava-derived data — **unaffected**.
> - GCP snapshot integrity metadata is not independently authenticated — **unaffected**.
> - ADC permissions depend on the runtime environment and are not independently constrained by application code — **unaffected**.
> **Owner:** Sutra
> **Reviewers:** Vidya / Dharma / Mānava
> **Review cadence:** When related guidance changes, and at other defined review points
> **Authority:** Mānava retains final product, architecture, publication, approval, and merge authority

## Traceable work

1. **Issue:** captures the problem, intended outcome, acceptance criteria,
   constraints, and unresolved questions.
2. **Repository guidance:** records durable conventions, boundaries, agent
   responsibilities, and testing instructions.
3. **Pull request:** contains the proposed implementation, linked Issue,
   validation evidence, review discussion, and remaining risks.
4. **Merge:** occurs only after human review and the final human merge
   decision.

Local tools perform edits and tests, but local conversations and files are not
the system of record for consequential decisions.

## Roles and authority

Agents may research, refine, implement approved work, review, and prepare
documentation within a bounded role. Agent comments and avatars identify
project-role content; they do not create separate GitHub identities or formal
human approvals. Agent-generated code and reviews remain subject to normal
validation and do not substitute for human review or merge authority.

Internal development guidance—`.github/agents`, `.github/skills`, repository
instructions, Issues, pull requests, and Wiki pages—is not application
runtime behavior and must remain separate from the product.

## Durable principles

- Keep consequential decisions and implementation history in GitHub.
- Use small, reviewable changes linked to bounded work.
- Preserve human approval and merge authority.
- Treat agents as advisory collaborators with explicit scopes.
- Separate development tooling from application runtime behavior.

## Context-dependent practice

Current role names and exact responsibilities may evolve. A trivial change may
not need an Issue, and automatic Copilot review may be useful without being
required.

## Sources

- [Tracking your work with issues](https://docs.github.com/en/issues/tracking-your-work-with-issues)
- [About pull requests](https://docs.github.com/en/pull-requests/get-started/about-pull-requests)
- [Custom instructions for GitHub Copilot](https://docs.github.com/en/copilot/concepts/prompting-and-context/custom-instructions)
- [Using GitHub Copilot code review](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/use-code-review)
