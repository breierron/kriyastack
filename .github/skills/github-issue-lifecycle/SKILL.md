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
[`docs/role-attribution.md`](../../../docs/role-attribution.md). The authenticated
GitHub account remains the author shown by GitHub; role labels and avatars do
not create a separate account, identity, authority, or approval mechanism. A
labelled comment is attributed project-role content, not a formal GitHub
review event.

When an agent authors a GitHub comment or an authored document section, begin
it with the responsible agent's approved avatar and bold name. Use the exact
avatar and alt text from `assets/avatars/manifest.json`, for example:

`<img src="https://raw.githubusercontent.com/breierron/kriyastack/main/assets/avatars/karma.png" width="96" alt="Karma: four ascending colored steps linked by a rising teal path."> **Karma**`

The authenticated GitHub account remains the author shown by GitHub. The
avatar and name identify the project role only; they do not imply an
independent account, identity, authority, or approval.

## Capture and refine

- Keep the Issue focused on one intended outcome.
- Record clear acceptance criteria, constraints, and relevant design questions.
- Research, recommendations, and refinement may happen before approval.
- Do not imply that an assignment, label, discussion, handoff, or skill
  invocation authorizes implementation or another consequential write.

## Approval gate

Before implementation, repository edits, or creating or updating an
implementation pull request, verify an explicit approval comment on the same
Issue. It must be authored by Ron's GitHub account, `@breierron`, clearly
approve the current scope, and match the Issue's intended outcome and
acceptance criteria. “Approved” on another Issue or in another conversation,
assignment, labels, and silence are not enough.

If the intended outcome, acceptance criteria, constraints, or implementation
scope materially changes after approval, pause and obtain Ron's explicit
approval of the revised scope in that same Issue. Approval authorizes bounded
work only; it never grants merge authority.

## Implementation and linkage

- Route approved bounded implementation through the project's role guidance,
  normally Sutra to Karma.
- Link the implementation pull request to the Issue, using `Closes #<number>`
  when the pull request completes the Issue.
- Validate the acceptance criteria with relevant tests, lint, or build checks.
- Keep follow-up work in a new Issue rather than silently expanding scope.

## Security-awareness checkpoint

When an approved implementation or handoff touches code or configuration that
can change browser storage, GCP snapshot integrity, or ADC/runtime
permissions, check the three findings summarized in the
[Initial Security Review](https://github.com/breierron/kriyastack/wiki/Initial-Securtity-Review):

1. Unencrypted personal workout and Strava-derived data in browser
   `localStorage`.
2. GCP snapshot integrity metadata that is not independently authenticated.
3. ADC permissions that depend on the runtime environment and are not
   independently constrained by application code.

The implementation handoff or pull request must record **addressed**,
**deferred**, or **unaffected** for each finding. This checkpoint is
awareness guidance only; it does not authorize remediation or runtime, IAM,
credential, storage, cryptographic, infrastructure, or Wiki changes. Any
remediation proposal needs a separate approved Issue or pull request.

## Handoff and closure

After Karma creates or updates an implementation pull request, Sutra should
route Dharma review of that current revision before presenting it to Ron.
Record review conclusions on the pull request. If changes are requested,
send only the bounded findings back to Karma and route a fresh Dharma review
after the update.

This guidance does not provide automatic Issue or pull-request monitoring or
triggers. It does not claim that a handoff is a live status signal.

Ron remains the human owner with final product, architecture, approval, and
merge authority. Do not merge a pull request or imply that Dharma or Sutra can
merge it.
