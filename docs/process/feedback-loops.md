![KARMA कर्म — Karma, lemma karman. Dictionary gloss: action, work, deed, function, duty, practice. A light Wiki and document header using the Karma role icon; project metaphor: ascending steps for approved implementation.](../../assets/headers/karma-wiki-light.svg)

# Feedback Loops


GitHub Issues and pull requests are the canonical records: they carry the
request, decisions, artifacts, responses, and provenance. A Project may make
that work visible, but it is not the source of truth.

> **Role:** Karma — implementation
> **Authenticated account:** @breierron
> **Date:** 2026-12-09
> **Contribution:** Migrated the durable feedback-loop and handoff principles from Wiki page 18 into this repository document.
> **Public rationale:** Make flow states, bounded handoffs, response states, and judgment boundaries discoverable without creating live project automation.
> **Craft and learning note:** Kept board state separate from response state and preserved the deferred automation boundary so visible workflow guidance does not become an implicit invariant.
> **Sources:** Wiki source `18-Kriya-Stack-Engineering-Principles-Feedback-Loops` ([Issue #161](https://github.com/breierron/kriyastack/issues/161)), [Issue #106](https://github.com/breierron/kriyastack/issues/106), [Issue #71](https://github.com/breierron/kriyastack/issues/71), [Issue #77](https://github.com/breierron/kriyastack/issues/77), [role-attribution guidance](../role-attribution.md)
> **Status:** Current repository guidance
> **Uncertainty and limits:** Detailed lifecycle semantics, Project fields, dashboards, saved views, and automation remain deferred; this is not a live status signal or formal review.
> **Authority:** Karma implemented Mānava-approved scope; this guidance does not create automation or replace Mānava's human approval and merge authority.
> **Scope:** Agent feedback loops and flow
> **Recorded:** 2026-12-09
> **Related Issues:** [#106](https://github.com/breierron/kriyastack/issues/106), [#71](https://github.com/breierron/kriyastack/issues/71), [#77](https://github.com/breierron/kriyastack/issues/77)
> **Boundary:** This document records principles only; it does not create automation, dashboards, agents, or live monitoring, and it does not authorize implementation or merge.
> **Initial Security Review:** [Initial Security Review record](https://github.com/breierron/kriyastack/wiki/51-Kriya-Stack-Security-Review-Initial-2026-12-07)
> - Browser `localStorage` contains unencrypted personal workout and Strava-derived data — **unaffected**.
> - GCP snapshot integrity metadata is not independently authenticated — **unaffected**.
> - ADC permissions depend on the runtime environment and are not independently constrained by application code — **unaffected**.
> **Owner:** Sūtra
> **Reviewers:** Dharma / Vidyā / Mānava
> **Review cadence:** When related guidance changes, and at other defined review points
> **Authority:** Mānava retains final product, architecture, publication, approval, and merge authority

## Flow

Use native GitHub Issue Status for delivery flow, not labels or a Projects
board. The [Issue approval gate](../../README.md#issue-approval-gate)
requires an open Issue in native `Todo`, explicit current-scope approval
on that Issue, and no unresolved blocker before starting implementation.
Record the start on the Issue; do not use a status change as its evidence.

Let GitHub handle its [built-in transitions](https://docs.github.com/en/issues/tracking-your-work-with-issues/learning-about-issues/about-issue-statuses#automatic-status-changes):

- A linked draft implementation PR can move the Issue to `In progress`.
  A linked PR ready for review can move it to `In review`, including when
  a linked draft is marked ready. Do not use empty placeholder PRs to signal
  review.
- When the last linked review-ready PR closes unmerged, leave the Issue
  open and keep GitHub's `In progress` status. If another linked review-ready
  PR remains, closing one does not trigger that transition.
- Link a PR that completes the Issue with `Closes #<number>` in its description
  against the default branch. The merge closes the Issue; unmerged closure
  does not. No agent gains merge authority from the link or status.

Response states independently describe review or handoff results:
`accepted`, `rejected`, `clarified`, or `blocked`. Record the responsible
role and a response or revised artifact before requesting a recheck. Neither
the response nor native Issue Status implies approval or completed review.

### Gate and transition examples

| Evidence | Decision or expected result |
| --- | --- |
| Open `Backlog`, no native status, or native status cannot be verified | No implementation start. Read-only research, discussion, and Issue refinement may proceed. |
| Open `Todo` with no explicit approval of the current scope on that Issue | Do not start; report missing approval. |
| Open `Todo` with current same-Issue approval but an unresolved blocker | Do not start; report the blocker. |
| Open `Todo` with current same-Issue approval and no unresolved blocker | Start and record the start on the Issue. |
| A draft implementation PR with actual changes is linked to the `Todo` Issue after the recorded start | GitHub can move `Todo` to `In progress`; the draft does not signal review. |
| Approved, recorded start; linked draft with actual changes becomes review-ready | GitHub can move `In progress` to `In review`; Dharma review is still pending. |
| Last linked review-ready PR closes unmerged | Leave the Issue open in `In progress`; do not reset it to `Todo` or close it. |
| Same-scope PR fix after a verifiable approval and start, no unresolved blocker | Continue without returning to `Todo`. Stop and report if approval or start cannot be verified, or a blocker remains. |
| Material scope change, even on an already-started Issue | Stop changed work until native `Todo`, explicit same-Issue approval of the revised scope, and no unresolved blocker are verified anew. |

## Bounded handoffs and visible defaults

A handoff identifies, at minimum:

- the canonical Issue or PR;
- the requested response or bounded outcome;
- the artifact revision or evidence being considered;
- the responsible recipient and blocker owner, when applicable;
- the response state and expected next step; and
- the relevant decision, exception, or escalation.

Use one active work item per recipient and one active recheck per reviewer for an
artifact as visible policy defaults. Review aging, WIP, blockers, stale
responses, and contradictory revisions during flow reviews. These are
coordination disciplines, not hard GitHub invariants; record explicit
exceptions.

## Automation and judgment

Mechanical automation may add Issues and pull requests to a Project,
synchronize selected statuses, archive completed items, validate links or
revision identifiers, and report WIP or aging. It must not self-approve work,
infer authorization, resolve authority disputes, or silently choose between
contradictory records. Judgment remains necessary for meaningful updates,
duplicate detection, evidence quality, contradiction resolution, escalation,
and honest response states.

Project fields, dashboards, saved views, and automation are explicitly
deferred to a separate approved increment. This document changes none of them.

## Concrete handoff

Dharma records a bounded clarification or requested change. Vidyā researches
that question, records cited evidence and uncertainty in the canonical Issue
or PR, and marks the response state. Karma implements only the approved
bounded revision, records the artifact revision and validation result, and
requests a recheck. Dharma rechecks and records `accepted`, `rejected`,
`clarified`, or `blocked`; Mānava retains final approval and merge authority.

## Source

- Wiki source `18-Kriya-Stack-Engineering-Principles-Feedback-Loops` ([Issue #161](https://github.com/breierron/kriyastack/issues/161))
- [Issue #71](https://github.com/breierron/kriyastack/issues/71)

## Revision record

> **Role:** Karma — implementation
> **Authenticated account:** @breierron
> **Date:** 2026-12-10
> **Contribution:** Corrective revision: replaced the earlier conceptual board flow with native GitHub Issue Status for implementation; kept bounded handoffs, independent response states, and human judgment.
> **Public rationale:** Align the existing flow with the [approved scope in #149](https://github.com/breierron/kriyastack/issues/149#issuecomment-7601961818) without adding a parallel status system.
> **Craft and learning note:** Separate eligibility to start from GitHub's PR-driven transitions so status is never mistaken for approval or review.
> **Sources:** [Issue #149](https://github.com/breierron/kriyastack/issues/149), [GitHub's native status documentation](https://docs.github.com/en/issues/tracking-your-work-with-issues/learning-about-issues/about-issue-statuses), and the previous guidance preserved in Git.
> **Status:** Repository workflow guidance; GitHub behavior verified against its documentation on 2026-12-10.
> **Uncertainty and limits:** Native status is in public preview. No separate board, workflow labels, automation, or migration of existing records.
> **Authority:** Karma implemented the approved scope; Mānava retains approval and merge authority.
