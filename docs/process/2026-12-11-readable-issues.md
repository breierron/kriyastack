![KARMA कर्म — Karma, lemma karman. Dictionary gloss: action, work, deed, function, duty, practice. A light Wiki and document header using the Karma role icon; project metaphor: ascending steps for approved implementation.](../../assets/headers/karma-wiki-light.svg)

# Readable Issues: research and template choice

> **Role:** Karma — implementation
> **Authenticated account:** `github-actions[bot]`
> **Date:** 2026-12-11
> **Contribution:** Recorded the research behind the template choice in [Issue #164](https://github.com/breierron/kriyastack/issues/164).
> **Public rationale:** Let readers understand a ticket before encountering technical details, without losing the detail needed to act.
> **Craft and learning note:** Use one opening for both audiences; separate the briefs by deliverable rather than duplicating tickets or splitting by label.
> **Sources:** [Research Issue #163](https://github.com/breierron/kriyastack/issues/163) and [Vidya's findings, relayed by Sutra](https://github.com/breierron/kriyastack/issues/163#issuecomment-7631308126).
> **Status:** Dated implementation rationale, not a live rollout record.
> **Uncertainty and limits:** No historical bug-report quality measurement or live form submission; see below.
> **Authority:** Records the approved repository design only; Mānava retains approval, publication, and merge authority.

## Evidence and choice

- [GOV.UK's user story guidance](https://www.gov.uk/service-manual/agile-delivery/writing-user-stories#how-to-write-a-user-story)
  puts the person's goal and reason first and encourages observable acceptance
  criteria. A direct explanation works here without a mandatory story format.
- [GitHub's Copilot guidance](https://docs.github.com/en/copilot/tutorials/cloud-agent/get-the-best-results#making-sure-your-issues-are-well-scoped)
  recommends a clear problem, complete acceptance criteria, and relevant file
  guidance. Keep that detail below the opening.
- [GitHub's issue form schema](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-githubs-form-schema)
  supports required inputs and preset labels, but Vidya found no documented
  conditional fields. Use two optional Markdown templates instead of forms or
  a template per label. **Make a change** keeps scope and proof of completion;
  **Research or decide** keeps the question, evidence, and decision separate
  from implementation. Use optional prompts only when useful.

The sources support the structure, not a finding that two templates work best
for Kriya Stack. Vidya did not measure historical bug reports or test a live
form submission. Revisit a dedicated bug form only if reports repeatedly omit
reproduction steps. No label rules, approval gates, or PR review authority change.

## Example review and rollout boundary

- [#162](https://github.com/breierron/kriyastack/issues/162) is a change: the
  opening should identify two failing project tests; the existing approved
  brief below it gives the file paths, exact expectations, limits, and checks.
- [#163](https://github.com/breierron/kriyastack/issues/163) is research: the
  opening identifies the need for clearer issues; the brief asks for cited
  evidence and a recommendation, not file changes.

The templates do not call for retroactive rewrites. The one-time open-Issue
editorial pass is separately tracked in #164 and follows merge; this note
does not record it as complete.
