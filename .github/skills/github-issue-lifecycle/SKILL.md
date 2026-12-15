---
name: github-issue-lifecycle
description: Use when helping capture, refine, approve, implement, or close a Kriya Stack GitHub Issue while preserving the project's human approval gate.
---

# GitHub Issue lifecycle

Use this skill as shared workflow guidance for Kriya Stack Issues. The
repository README and the role-specific files under `.github/agents/` remain
authoritative if guidance differs. This skill does not create a new authority
layer.

## Agent attribution

The canonical role-attribution and formal-review limitations are in
[`docs/role-attribution.md`](../../../docs/role-attribution.md). Follow it for
the shared account, identity, authority, and formal-review distinctions.

When an agent authors a GitHub comment, begin it with the responsible agent's
wide dark GitHub/comment header and readable bold role label. Use the exact
header asset and accessible alt text from `assets/avatars/manifest.json`, for
example:

`<img src="https://raw.githubusercontent.com/breierron/kriyastack/main/assets/headers/karma-github-dark.svg" alt="KARMA कर्म — Karma, lemma karman. Dictionary gloss: action, work, deed, function, duty, practice. A dark GitHub and comment header using the Karma role icon; project metaphor: ascending steps for approved implementation."> **Karma**`

For repository or Wiki documents, use the matching light `*-wiki-light.svg`
header. The square avatar PNG is only a rendering fallback. Follow
`docs/role-attribution.md` for the canonical surface, identity, and authority
rules.

For Issue comments, follow the shared
[agent comment writing guidance](../../../docs/role-attribution.md#writing-agent-github-comments).

## Capture and refine

- Keep the Issue focused on one intended outcome. Open with what someone is
  trying to do, what needs attention, and why it matters. Use plain language;
  leave file names, commands, and other technical details for the sections below.
- Choose an optional Markdown template by intended outcome, not by label:
  - [Make a change](../../ISSUE_TEMPLATE/implementation.md) for a change.
    Record the outcome, observable acceptance criteria, constraints, and
    [impact and planned validation](../../../docs/process/change-impact-checklists.md).
  - [Research or decide](../../ISSUE_TEMPLATE/research.md) for an answer or
    recommendation. State the question, scope, evidence to bring back, and
    answer or decision needed. A simple question does not need a template.
- Use only the prompts that fit: reproduction for a bug, a use case for an
  enhancement, the reader and task for documentation, or the interaction and
  barrier for accessibility. Do not make a template for every label.
- Do not retroactively rewrite existing Issues by default. Keep approved
  scope, evidence, and approval records intact.
- Research, recommendations, and refinement may happen before approval.
- Do not imply that an assignment, label, discussion, handoff, or skill
  invocation authorizes implementation or another consequential write.

## Issue fields and milestones

### Type and labels

When opening or refining a new Issue, Sūtra or the Issue author selects the
native Type (`Task`, `Bug`, or `Feature`) when the fit is clear. Type describes
the kind of work; use the outcome label once the expected deliverable is clear:

- `planning`: The work ends in a recommendation or decision, not a project
  change. [Issue #157](https://github.com/breierron/kriyastack/issues/157)
  compares options and recommends a plan; that discussion does not authorize
  implementation.
- `implementation`: The work delivers a change to code, documentation, or
  another part of the project.

Add context labels such as `documentation` only when they help someone
understand the work. Do not duplicate the Type with a label, create custom
Types, or backfill existing Issues. For example, #177 would be `Task` +
`planning`; a task that delivers a docs change can be `Task` +
`implementation` with `documentation` as useful context.

### Dependencies and related work

Sūtra or the Issue owner uses native `blocked by` only when the work cannot
responsibly proceed without a specific result from another Issue. Name what
is missing and what result clears the blocker. For example, if implementation
needs a design decision, the recorded decision is what clears the blocker;
if the research is useful but not required, link it as context instead. Use
a parent/sub-issue relationship when the smaller Issue contributes work to
a larger outcome, not as a substitute for a blocker.

### Milestone fit before implementation

Sūtra checks for a fitting milestone before implementation. Assign one when
the fit is clear; otherwise record on the Issue why none fits. Ask Mānava when
assigning a milestone would mean choosing between project goals. A Maintenance
milestone is for genuine upkeep, not a fallback for work without a clear fit.

Downstream maintainers use a milestone in their own repository to state the
goal and completion criteria and link the contributing Issues. If the goal
is unclear, Sūtra helps the downstream project owner clarify it, and that
owner confirms the direction before a milestone is proposed. Link a planning
Issue or a short repository document if the rationale needs more room. No
separate Wiki is required.

Example: In a downstream repository, a **Pilot inventory import** milestone
could aim to let a maintainer load an inventory file without manual entry.
It is complete when the maintainer imports a sample CSV and confirms every
item appears in the inventory. Link the Issues for building the import and
validating it with the maintainer.

### When a field is unavailable

Field availability and permissions can differ by repository. If you cannot
verify a field or set a required value, report which field and what could not
be verified or set on the Issue or at handoff. Do not assume a write worked
or create a duplicate label or Projects field as a substitute. Labels and
milestones provide context, not workflow state or authorization. Neither they
nor a Projects field can substitute for native GitHub Issue Status or explicit
same-Issue approval. If any [start check](#approval-gate) cannot be verified,
do not start.

## Approval gate

Follow the [README Issue approval gate](../../../README.md#issue-approval-gate).
Before drafting or making code or documentation changes, opening an
implementation PR, or publishing documentation, verify native `Todo` on the
open Issue, explicit approval on the same Issue, and no unresolved blocker.
Read native `status` in GitHub or its API, not Open/Closed state, labels, or a
Projects field. Backlog, missing, or unverifiable status does not permit a
start; read-only research, discussion, and Issue refinement may proceed.
If a check fails, report what is missing on the Issue or at handoff.
Record the start on the Issue once all checks pass.

The approval comment must be authored by authenticated `@breierron` account,
clearly approve the current scope, and match the Issue's intended outcome and
acceptance criteria. “Approved” on another Issue or in another conversation,
assignment, labels, and silence are not enough.

Continue already-started work or in-scope PR fixes without returning to
`Todo` only if original approval and the recorded start are verifiable and
no unresolved blocker remains. If the intended outcome, acceptance criteria,
constraints, or implementation scope materially change, pause the changed
work and recheck native `Todo`, explicit same-Issue approval of the revised
scope, and no unresolved blocker. Approval authorizes bounded work only;
it never grants merge authority.

## Implementation and linkage

- Route approved bounded implementation through the project's role guidance,
  normally Sūtra to Karma.
- Link the implementation pull request to the Issue, using `Closes #<number>`
  when the pull request completes the Issue. Use a non-closing reference if
  approved work remains after merge.
- Follow the [native PR transitions](../../../docs/process/feedback-loops.md#flow);
  do not set workflow labels or use a board to substitute for native status.
- Validate the acceptance criteria with relevant tests, lint, or build checks.
- Keep follow-up work in a new Issue rather than silently expanding scope.

## Security-awareness checkpoint

When approved work can change browser storage, GCP snapshot integrity, or
ADC/runtime permissions, apply the
[security checks in the README](../../../README.md#security-boundaries-for-future-work).

The implementation handoff or pull request must record **addressed**,
**deferred**, or **unaffected** for each area. This checkpoint is
awareness guidance only; it does not authorize remediation or runtime, IAM,
credential, storage, cryptographic, infrastructure, or Wiki changes. Any
remediation proposal needs a separate approved Issue or pull request.

## Handoff and closure

After Karma creates or updates an implementation pull request, Sūtra should
route Dharma review of that current revision before presenting it to Mānava.
Have the reviewer post their own regular comment and
[verify the live PR record](../github-pull-request-lifecycle/SKILL.md#verify-before-reporting-review-complete)
before reporting review complete. If changes are requested,
send only the bounded findings back to Karma and route a fresh Dharma review
after the update.

This guidance does not provide automatic Issue or pull-request monitoring or
triggers. It does not claim that a handoff is a live status signal.

Mānava remains the human owner with final product, architecture, approval, and
merge authority. Do not merge a pull request or imply that Dharma or Sūtra can
merge it.

## Revision record

![KARMA कर्म — Karma, lemma karman. Dictionary gloss: action, work, deed, function, duty, practice. A light Wiki and document header using the Karma role icon; project metaphor: ascending steps for approved implementation.](../../../assets/headers/karma-wiki-light.svg)

> **Role:** Karma — implementation
> **Authenticated account:** @breierron
> **Date:** 2026-12-15
> **Contribution:** Documented native Issue fields and downstream milestones.
> **Public rationale:** Explain what each field answers without duplicating tracking or changing the start gate.
> **Craft and learning note:** Organize the guidance by the decision a reader makes and keep the downstream example beside the milestone guidance.
> **Sources:** [Approved Issue #190](https://github.com/breierron/kriyastack/issues/190) and the [#177 recommendation](https://github.com/breierron/kriyastack/issues/177#issuecomment-7744366541)
> **Status:** Repository guidance; implementation of an approved decision.
> **Uncertainty and limits:** The previous label and start-gate rules remain in force. Downstream field availability and permissions vary; no live field edits were tested.
> **Authority:** Mānava retains approval, publication, and merge authority.
