# First consumer sandbox: post-implementation reflection ceremony

![KARMA कर्म — Karma, lemma karman. Dictionary gloss: action, work, deed, function, duty, practice. A light Wiki and document header using the Karma role icon; project metaphor: ascending steps for approved implementation.](../../assets/headers/karma-wiki-light.svg)

## Scope, date, and inputs

**Karma** — implementation synthesis

- **Role:** Karma — implementation
- **Authenticated account:** `@breierron`
- **Date:** 2026-12-10
- **Contribution:** One record of what helped and what was harder when shipping
  the first consumer sandbox app under a human-controlled Issue and PR process.
- **Public rationale:** Keep the lessons from the completed experiment visible
  without reopening it or changing project guidance.
- **Craft and learning note:** Separate delivery, review, and acceptance
  evidence so that a successful build does not hide what was left untested.
- **Sources:** [Experiment #143](https://github.com/breierron/kriyastack/issues/143),
  the [working draft in #144](https://github.com/breierron/kriyastack/issues/144),
  and [Sutra's reflection](https://github.com/breierron/kriyastack/issues/144#issuecomment-7597290046).
- **Status:** Historical reflection with an advisory proposal; not a standup
  trail or a new workflow.
- **Uncertainty and limits:** This is a synthesis, not firsthand remarks or a
  rerun of sandbox checks. Private evidence is not reproduced here.
- **Authority:** [Mānava approved this record only](https://github.com/breierron/kriyastack/issues/144#issuecomment-7597786155)
  under #144. Mānava retains approval, publication, and merge authority.

## Observations and gaps

- **A small app shipped.** The browser page and its question bank were two
  separate files, so gameplay and content could be implemented and reviewed
  separately. Mānava accepted the playable app and stopped the experiment
  after exercising the human-controlled Issue approval and PR merge process.
- **Content needed judgment as well as tests.** Review caught a question that
  did not specify regular-season play. The wording was narrowed; the key
  still passed the same structural checks. A valid key did not establish
  that the original wording had only one defensible answer.
- **The Wiki destination was assumed, not confirmed.** It was not available
  for the private sandbox. Both documents were kept as repository Markdown
  without changing access.
- **One working session did not prove repeatable setup.** Local guidance was
  found in that session. The experiment did not establish clean-checkout setup
  or demonstrate what happens when guidance is missing or invalid.
- **Browser checks were not full manual acceptance.** Reported checks covered
  play from local files in browser offline mode, keyboard interaction, and
  accessibility-tree inspection. They did not establish play with networking
  disabled at the OS level or verify what a person hears from a screen reader.

## Lessons

Keep the product small and the checks specific. Split content from behavior
when they need different kinds of review. Confirm the document destination
before promising it; repository Markdown is a practical fallback when Wiki
publication is not itself the goal. Check setup from a fresh checkout with
valid, missing, and invalid guidance, and record those results separately
from gameplay and manual acceptance.

## Proposal: measure one comparable build

If Mānava chooses to run another small consumer build, use one bounded Issue
and one PR if the work fits. Agree on the acceptance checks, confirm the
tools and destination, and set a credit threshold up front. At the threshold,
pause for Mānava to decide whether to continue.

Use the same credit measurement source and comparable scope and start/stop
points. Compare credits alongside approval round trips, duplicate checks,
and defects caught. If there is no comparable baseline, report that rather
than claiming savings. Keep explicit same-Issue approval, independent review
of facts and behavior, and Mānava's merge decision. Record check results once
on the tested revision and reuse them only when the revision and coverage
still match. Fewer steps count as an improvement only if the acceptance
evidence and review quality hold up.

## Recorded human disposition

Mānava closed #143 on 2026-12-10 after accepting the bounded delivery, not as
a sign-off on the unverified checks. No proposed follow-up was approved.
This record leaves the experiment closed and does not change the app, shared
guidance, or the standup trail contract.
