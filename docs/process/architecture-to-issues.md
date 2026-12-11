![KARMA कर्म — Karma, lemma karman. Dictionary gloss: action, work, deed, function, duty, practice. A light Wiki and document header using the Karma role icon; project metaphor: ascending steps for approved implementation.](../../assets/headers/karma-wiki-light.svg)

# Architecture to Issues and Pull Requests


Architecture documentation explains **why**. Issues and pull requests show
**what was approved, changed, and validated**.

> **Role:** Karma — implementation
> **Authenticated account:** @breierron
> **Date:** 2026-12-09
> **Contribution:** Migrated the durable architecture-to-Issue and pull-request workflow from Wiki page 17 into this repository document.
> **Public rationale:** Preserve the boundary between architectural reasoning, approved work, implementation, review, and human merge decisions.
> **Craft and learning note:** Retained the source workflow and extraction safeguards while making non-goals, uncertainty, and deferred tooling visible for later bounded decisions.
> **Sources:** Wiki source `17-Kriya-Stack-Engineering-Principles-Architecture-to-Issues-PRs` ([Issue #161](https://github.com/breierron/kriyastack/issues/161)), [Issue #106](https://github.com/breierron/kriyastack/issues/106), [Issue #54](https://github.com/breierron/kriyastack/issues/54), [Issue #55](https://github.com/breierron/kriyastack/issues/55), [Issue #56](https://github.com/breierron/kriyastack/issues/56), [Issue #69](https://github.com/breierron/kriyastack/issues/69), [role-attribution guidance](../role-attribution.md)
> **Status:** Current repository guidance
> **Uncertainty and limits:** Formal ADR tools, project boards, and Wiki publication workflows remain optional unless separately adopted. The implementation-bearing Issue and pull-request templates are current repository guidance; extraction and deletion decisions require separate approval.
> **Authority:** Karma implemented Mānava-approved scope; this guidance does not replace Mānava's approval, publication, or merge authority.
> **Scope:** Architecture-to-Issue and pull-request workflow
> **Recorded:** 2026-12-09
> **Related Issues:** [#106](https://github.com/breierron/kriyastack/issues/106), [#54](https://github.com/breierron/kriyastack/issues/54), [#55](https://github.com/breierron/kriyastack/issues/55), [#56](https://github.com/breierron/kriyastack/issues/56), [#69](https://github.com/breierron/kriyastack/issues/69)
> **Boundary:** This document records delivery principles only; it does not authorize repository creation, migration, plugin/runtime work, deletion, or merge.
> **Initial Security Review:** [Initial Security Review record](https://github.com/breierron/kriyastack/wiki/51-Kriya-Stack-Security-Review-Initial-2026-12-07)
> - Browser `localStorage` contains unencrypted personal workout and Strava-derived data — **unaffected**.
> - GCP snapshot integrity metadata is not independently authenticated — **unaffected**.
> - ADC permissions depend on the runtime environment and are not independently constrained by application code — **unaffected**.
> **Owner:** Sutra
> **Reviewers:** Dharma / Vidya / Mānava
> **Review cadence:** When related guidance changes, and at other defined review points
> **Authority:** Mānava retains final product, architecture, publication, approval, and merge authority

## The delivery path

1. **Architecture note or decision draft:** state context, problem, options,
   constraints, tradeoffs, recommendation, non-goals, and uncertainty.
2. **Issue refinement:** open with the goal, problem, and why it matters in
   plain language. Put the intended outcome, acceptance criteria, risks, and
   open questions below that opening.
3. **Human approval:** obtain explicit approval on that same Issue. Research
   and recommendation do not authorize implementation.
4. **Implementation pull request:** link the Issue, describe the change,
   document validation and limitations, and identify relevant implications.
5. **Specialist review:** obtain applicable review and resolve or escalate
   findings.
6. **Human decision:** Mānava performs final review and decides whether to merge.
7. **Record the result:** distinguish proposed, accepted, deferred, and
   rejected options after the decision is actually made.

Architecture documents should not silently become requirements. If scope,
constraints, acceptance criteria, or implementation approach materially
changes after approval, pause and obtain revised approval on the same Issue.

## Boundary before extraction

Before extracting code or guidance, define the intended repository,
responsibility, and ownership boundaries. Inventory relevant files, tests,
dependencies, runtime assumptions, documentation, interfaces, and owners.
Keep classification, boundary approval, repository creation, migration,
validation, implementation, and deletion as separately visible decisions.

Preserve source links, file references, compatibility assumptions, migration
risks, intentional breaks, unresolved ownership, and preservation decisions.
Use non-destructive inventory, review, and validation before destructive work.
A research result or approved boundary is not extraction authorization.

## Durable principles

- Record significant architectural reasoning and alternatives.
- Link decisions to the Issues and pull requests that enact them.
- Keep proposals, approvals, implementation, review, and merge distinct.
- Make non-goals, uncertainty, and deferred work visible.
- Reconcile architecture records with resulting project state.
- Preserve human decision and merge authority.

## Context-dependent practice

GitHub Issues and pull requests are the lightweight work record. `Closes
#<number>` is appropriate when a pull request completes an Issue. Formal ADR
tools, project boards, and Wiki publication workflows remain optional. Use
[Make a change](../../.github/ISSUE_TEMPLATE/implementation.md) and the
[pull-request template](../../.github/pull_request_template.md) as guidance
for repository changes. Use [Research or decide](../../.github/ISSUE_TEMPLATE/research.md)
when the deliverable is an answer or recommendation, not implementation.

## Sources

- [Tracking your work with issues](https://docs.github.com/en/issues/tracking-your-work-with-issues)
- [About pull requests](https://docs.github.com/en/pull-requests/get-started/about-pull-requests)
- [Kriya Stack README](https://github.com/breierron/kriyastack/blob/main/README.md)
