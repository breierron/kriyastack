---
name: github-pull-request-lifecycle
description: Use when preparing, validating, reviewing, revising, or handing off a Kriya Stack pull request without bypassing Issue approval or human merge authority.
---

# GitHub pull-request lifecycle

Use this skill as shared workflow guidance for Kriya Stack pull requests. The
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

For PR comments, follow the shared
[agent comment writing guidance](../../../docs/role-attribution.md#writing-agent-github-comments).

## Before opening a pull request

- Confirm the work has explicit approval on the same relevant Issue from
  authenticated `@breierron` account, matching the current scope and
  acceptance criteria.
- Apply the [README start and continuation gate](../../../README.md#issue-approval-gate).
  If work has not started, require native `Todo`, current same-Issue approval,
  and no unresolved blocker, and record the start before proceeding. Otherwise,
  verify the original approval and recorded start and check for blockers;
  in-scope work does not require returning to `Todo`. Material scope changes
  require the full start gate again.
- Do not treat assignment, labels, discussion, a handoff, or invoking this
  skill as authorization for implementation or another consequential write.
- Keep the branch and pull request focused on the approved scope.
- Link the pull request to its Issue, using `Closes #<number>` in the description
  of a PR against the default branch when it completes the Issue.
- Use [native Issue Status transitions](../../../docs/process/feedback-loops.md#flow):
  a linked draft with actual changes can move the Issue to `In progress`; a
  linked non-draft PR or marking the draft ready can move it to `In review`.
  Do not use empty placeholders to signal review. When the last linked
  review-ready PR closes unmerged, leave the Issue open in `In progress`.
  The linked PR's merge, not its unmerged closure, closes the completed Issue.

## Pull-request contents and validation

Describe what changed, why it changed, how it was validated, assumptions,
limitations, risks, and any architectural questions for Dharma or Mānava.
Run the relevant automated tests and available lint, static-analysis, and
build checks. Report unavailable checks honestly; do not weaken validation to
make a pull request pass.

### Optional implementation handoff/evidence checklist

When useful, an implementation handoff or pull-request description may briefly
record:

- Issue and approved scope;
- same-Issue Mānava approval verified;
- validation performed and limitations;
- applicable security status for each finding;
- current commit and pull request;
- Dharma's conclusion; and
- Mānava's remaining decision.

This checklist is optional, advisory, and adaptable. It is not a mandatory
template, approval mechanism, or substitute for the current project records.

### Verification before authority

Before relying on a statement, distinguish its source and authority:

- current repository, Wiki, Issue, and pull-request facts must be verified
  against those current records;
- recommendations are advisory options, not decisions;
- memory or Chronicle output may be an optional evidence aid, but is advisory
  only and must be checked against current repository, Wiki, Issue, and
  pull-request records; and
- approved decisions require an explicit current approval record, such as
  Mānava's same-Issue approval, and are the only basis for authorized scope.

Neither memory nor Chronicle output authorizes implementation, publication,
approval, or merging.

For code or configuration that can change browser storage, GCP snapshot
integrity, or ADC/runtime permissions, link the
[Initial Security Review](https://github.com/breierron/kriyastack/wiki/51-Kriya-Stack-Security-Review-Initial-2026-12-07)
and record one status for each finding. These findings describe the retired
application's context, not every new app:

1. Browser `localStorage` contains unencrypted personal workout and
   Strava-derived data — **addressed**, **deferred**, or **unaffected**.
2. GCP snapshot integrity metadata is not independently authenticated —
   **addressed**, **deferred**, or **unaffected**.
3. ADC permissions depend on the runtime environment and are not independently
   constrained by application code — **addressed**, **deferred**, or
   **unaffected**.

This is a focused awareness and handoff requirement, not authorization for
runtime, IAM, credential, storage, cryptographic, infrastructure, or Wiki
changes. Propose remediation in a separate approved Issue or pull request.

## Review handoff and revisions

After Karma creates or updates an implementation pull request, Sūtra routes
Dharma review of the current revision before presenting it to Mānava. Dharma is
the architecture and engineering review role, not the human approver.

### Reviewer-owned PR record

Every Kriya agent acting as a PR reviewer, including a specialist, posts
their own regular PR comment, not a formal GitHub review or a relayed
summary. Start with the role's standard GitHub header, then use these lines
(replace the example SHA with the full commit reviewed):

```text
**Dharma** — PR review
Scope: architecture-and-engineering
Commit: 0123456789abcdef0123456789abcdef01234567
Verdict: APPROVE
Next action: None
```

Dharma uses `APPROVE` or `APPROVE WITH NON-BLOCKING COMMENTS` when no action is
required. Specialists use `NO BLOCKING FINDINGS`, their own role, and a
distinct lowercase scope (for example, `documentation`). A favorable
verdict uses `Next action: None`. Use `CHANGES REQUIRED` with a specific
required next action. After a blank line, describe what you checked, findings
and limitations. A specialist verdict never replaces Dharma's architecture
and engineering review.

Post a new comment when the review verdict changes; don't edit the structured
record. If a favorable verdict resolves a request on the **same commit**,
add `Resolves: <comment-url>` immediately after `Next action`, listing the
regular PR comment links separated by single spaces if resolving multiple
requests. Explain the resolution below the record. A new PR head needs a
fresh review even if an earlier review was favorable.

### Verify before reporting review complete

Sūtra takes the reviewer's comment link and checks the live PR before
reporting review complete or sending the PR to Mānava. With Node.js and an
authenticated `gh`, run (substitute the actual PR and comment link):

```sh
node .kriya/verify-pr-review.mjs OWNER/REPO PR Dharma architecture-and-engineering "https://github.com/OWNER/REPO/pull/PR#issuecomment-ID"
```

For a specialist, pass the expected role and assigned scope, not values
inferred from the candidate comment. The verifier's role arguments remain
`Sutra` and `Vidya` for the Sūtra and Vidyā bylines. The check reads GitHub only.
Exit `0` reports `review verified` with the effective favorable verdict, head SHA,
and comment link. Exit `1` reports `review not verified`: don't report the PR
ready. Route missing posting, stale records, or unclear results back to the
reviewer for posting or re-review. If the reviewer cannot post, do not
substitute chat or repost their result. Route known requests for changes to
Karma as below; do not ask Mānava to relay routine handoffs.

The verifier checks the visible structured record, not its substance or a
separate agent identity. It uses regular comments from the existing shared
`@breierron` account, checks the current head and required role and scope,
and will not let an old approval or unspecified resolution override a change
request. An edited review record for the required role fails closed even if
its current text names another scope or commit. Applicable records that are
minimized, ambiguous, or cannot be ordered also fail closed. If reposting
cannot clear the ambiguity, Sūtra records the blocker on the PR and
escalates it to Mānava without claiming that the review was verified. Do
not delete or hide review history to get a passing check. If the review
prose or other visible evidence contradicts the structured record, report
**review not verified** and ask the reviewer to clarify. A passing result
is a snapshot, not a merge gate, readiness label, formal review event, or
authority to merge.

### Revision loop

If Dharma requests changes, recheck continuation eligibility, make the
smallest bounded correction on the same branch, rerun relevant validation,
and route the updated revision to Dharma again. The review loop allows at
most three Dharma review cycles after the
initial pull-request update, including the first review. Do not start a fourth
cycle under the same authorization. If cycle three still requires changes or
feedback is ping-ponging, stop and escalate the unresolved findings and cycle
history to Mānava.

## Merge authority

Once Dharma's favorable review of the settled pull request is verified, present
it to Mānava for their own review and merge decision with the comment link and
reviewed SHA. Mānava retains final product, architecture, approval,
and merge authority. This skill never authorizes a merge.

This guidance does not provide automatic Issue or pull-request monitoring or
triggers, and it does not imply that a skill invocation or handoff monitors
GitHub automatically.
