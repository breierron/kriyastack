![KARMA कर्म — Karma, lemma karman. Dictionary gloss: action, work, deed, function, duty, practice. A light Wiki and document header using the Karma role icon; project metaphor: ascending steps for approved implementation.](../../assets/headers/karma-wiki-light.svg)

# Change-impact checklists

Use this checklist when an Issue or pull request may change repository
documentation, tests, provenance, security guidance, or review evidence. It
makes the impact visible without adding a new approval layer.

> **Role:** Karma — implementation
> **Authenticated account:** @breierron
> **Date:** 2026-12-09
> **Contribution:** Implemented the approved change-impact workflow from Issues #124 and #125.
> **Public rationale:** Make documentation, testing, provenance, security, and review decisions visible while keeping the process small and human-directed.
> **Sources:** [Issue #124](https://github.com/breierron/kriyastack/issues/124), [Issue #125](https://github.com/breierron/kriyastack/issues/125), [role-attribution guidance](../role-attribution.md)
> **Status:** Current repository guidance
> **Authority:** Mānava retains final product, architecture, approval, publication, and merge authority.
> **Security status:** This documentation and workflow change leaves all three Initial Security Review findings **unaffected**.

## Purpose and limits

The change-impact check applies to implementation-bearing Issues and pull
requests. It makes four impact decisions visible:

1. **Documentation:** changed, unchanged, or not applicable, with a reason.
2. **Tests:** added or updated, run, unavailable, or not applicable, with
   evidence or a reason.
3. **Provenance/history:** records preserved, updated, or intentionally
   unaffected.
4. **Security:** each applicable Initial Security Review finding is marked
   addressed, deferred, or unaffected.

Validation evidence and review routing are recorded separately from those four
impact decisions. A reason is required when a field is marked `not applicable`
or `unaffected`; this keeps the check useful without requiring ceremony for
unrelated work.

The check does not decide whether a human explanation is substantively
sufficient. It does not automatically invoke or monitor agents, replace Mānava's
same-Issue approval, or replace Mānava's final merge decision. Existing Issues,
comments, pull requests, and historical records are not retroactively rewritten.

## Lifecycle use

The implementation Issue records anticipated impact and planned routing:

- expected documentation and test changes;
- provenance or historical-record concerns;
- security findings that may apply; and
- specialists whose read-only input may be useful.

The pull request records actual changes and evidence:

- documentation and tests changed or intentionally unchanged;
- commands run and unavailable checks;
- historical records preserved or intentionally unaffected;
- per-finding security status; and
- completed Dharma review plus any risk-based specialist checks.

For changes, start with a plain-language opening, then put acceptance
criteria, constraints, impact decisions, and planned validation below it.
Use these templates as guidance, not a requirement:

- [Make a change](../../.github/ISSUE_TEMPLATE/implementation.md)
- [pull-request template](../../.github/pull_request_template.md)

For work that ends in an answer or recommendation rather than a change, use
[Research or decide](../../.github/ISSUE_TEMPLATE/research.md) for the question,
evidence, and decision needed, without the implementation impact checklist.
Administrative items and simple discussions can use a shorter description.
See the [dated template research note](2026-12-11-readable-issues.md) for the
reason for this split and its limits.

## Roles

- **Sūtra** checks the Issue fields during refinement, keeps the scope clear,
  and routes only applicable specialist checks.
- **Karma** records the implementation decisions, evidence, limitations, and
  security statuses in the pull request.
- **Lekha** performs a risk-based documentation and provenance check when
  requested or useful; it does not approve or merge.
- **Raksha** performs a risk-based quality and regression check when requested
  or useful; it does not approve or merge.
- **Vidyā** remains available for bounded technical or historical research when
  uncertainty requires evidence.
- **Dharma** reviews every implementation pull request for architecture,
  engineering quality, impact decisions, and evidence.
- **Mānava** retains approval and merge authority.

No checklist, assignment, label, handoff, or template authorizes
implementation. Approval must be an explicit comment from `@breierron` on the
same Issue, and a passing checklist does not authorize merging.

## Security awareness

When the work touches the relevant runtime or configuration, link the
[Initial Security Review](https://github.com/breierron/kriyastack/wiki/51-Kriya-Stack-Security-Review-Initial-2026-12-07)
and record one status for each finding. These findings describe the retired
application's context, not every new app:

1. Unencrypted personal workout and Strava-derived data in browser
   `localStorage`.
2. GCP snapshot integrity metadata is not independently authenticated.
3. ADC permissions depend on the runtime environment and are not independently
   constrained by application code.

This is an awareness and handoff record only. Security remediation remains
outside this workflow and requires a separate approved Issue or pull request.

For this documentation and workflow change, the recorded status is:

1. Browser `localStorage` finding — **unaffected**.
2. GCP snapshot integrity finding — **unaffected**.
3. ADC permission finding — **unaffected**.

