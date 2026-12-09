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
> **Sources:** [Wiki page 18](https://github.com/breierron/kriyastack/wiki/18-Kriya-Stack-Engineering-Principles-Feedback-Loops), [Issue #106](https://github.com/breierron/kriyastack/issues/106), [Issue #71](https://github.com/breierron/kriyastack/issues/71), [Issue #77](https://github.com/breierron/kriyastack/issues/77), [role-attribution guidance](../role-attribution.md)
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
> **Owner:** Sutra
> **Reviewers:** Dharma / Vidya / Mānava
> **Review cadence:** When related guidance changes, and at other defined review points
> **Authority:** Mānava retains final product, architecture, publication, approval, and merge authority

## Flow

The normal flow is:

`Captured → Ready → In progress → Response recorded → Recheck → Done`

`Escalated` and `Deferred` are explicit exception states. Agents pull work
only from `Ready`. A response or revised artifact is required before
`Recheck`; work returns to `Ready` only for a new bounded revision or new
evidence.

Board states describe delivery flow: `Captured`, `Ready`, `In progress`,
`Recheck`, `Done`, `Escalated`, or `Deferred`. Response states independently
describe review or handoff results: `accepted`, `rejected`, `clarified`, or
`blocked`. A board transition does not imply a response state, and response
changes identify the responsible role. Mānava retains human authority for
product, architecture, approval, and merge decisions.

## Bounded handoffs and visible defaults

A handoff identifies, at minimum:

- the canonical Issue or PR;
- the requested response or bounded outcome;
- the artifact revision or evidence being considered;
- the responsible recipient and blocker owner, when applicable;
- the response state and next board state; and
- the relevant decision, exception, or escalation.

Use one active card per recipient and one active recheck per reviewer for an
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

Dharma records a bounded clarification or requested change. Vidya researches
that question, records cited evidence and uncertainty in the canonical Issue
or PR, and marks the response state. Karma implements only the approved
bounded revision, records the artifact revision and validation result, and
moves work to `Recheck`. Dharma rechecks and records `accepted`, `rejected`,
`clarified`, or `blocked`; Mānava retains final approval and merge authority.

## Source

- [Wiki page 18](https://github.com/breierron/kriyastack/wiki/18-Kriya-Stack-Engineering-Principles-Feedback-Loops)
- [Issue #71](https://github.com/breierron/kriyastack/issues/71)
