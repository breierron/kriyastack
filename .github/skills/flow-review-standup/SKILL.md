---
name: flow-review-standup
description: Use on demand to produce a read-only, evidence-timestamped Kanban flow-review snapshot without changing GitHub records or implying live monitoring.
---

# Flow review / standup

This is a callable, read-only snapshot over the repository's existing
GitHub-centered Kanban evidence. Invoke it on demand; it is not a scheduled
meeting, live monitor, dashboard, or second system of record.

## Agent attribution

The canonical role-attribution and formal-review limitations are in
[`docs/role-attribution.md`](../../../docs/role-attribution.md). Role labels
do not create a separate account, authority, approval mechanism, or system of
record. When an agent authors a related GitHub comment, use the responsible role's
wide dark `*-github-dark.svg` header and exact accessible metadata from
`assets/avatars/manifest.json`; the authenticated GitHub account remains the
author. Use the matching light `*-wiki-light.svg` header for documents. A
square avatar PNG is only a rendering fallback.

## Trigger and inputs

Trigger this skill when a person or coordinating agent explicitly requests a
flow review or standup. Use only currently visible evidence from:

- GitHub Issues, including native Issue Status, dependencies, labels for
  filtering, milestones, assignees, and comments;
- linked pull requests and their review/check status; and
- repository state relevant to the requested scope.

The invocation may be repository-wide or bounded to a label, milestone, or
set of Issues. State the scope and the snapshot timestamp before interpreting
evidence. Do not infer a state transition from silence, assignment, or a stale
comment.

## Evidence and judgment rules

- Every material claim includes its source and the source's timestamp. The
  snapshot timestamp is the time the evidence was read, not a claim that the
  underlying work is current.
- Use `active` for visible in-progress evidence, `last-known` for the latest
  visible movement without claiming current activity, `blocked` only when a
  visible blocker or dependency supports it, and `unknown` when GitHub cannot
  establish the claim.
- Mark conclusions such as “stale,” “capacity exists,” “blocker is resolved,”
  or “oldest eligible item” as coordinator/agent judgment, and include the
  mechanical evidence and age basis behind them.
- WIP counts and aging thresholds are policy defaults, not universal GitHub
  facts. Report an unknown if no threshold is visible. Use the
  [start gate](../../../README.md#issue-approval-gate) for a proposed next pull:
  open native `Todo`, current same-Issue approval, and no unresolved blocker.
  Do not infer native status from labels, assignment, or a Projects field.
- A requested handoff, approval, transition, or next pull is not evidence that
  it occurred. The report may propose an action but must not perform it.

## Output

Return this bounded report and stop after the evidence snapshot and proposed
actions:

```text
Scope: <repository, filter, or Issue/PR set>
Snapshot: <ISO-8601 timestamp and timezone>
Active: <Issue/PR, owner, evidence source and timestamp>
Last-known: <item, latest meaningful evidence source and timestamp>
Blocked: <item, blocker/dependency, source and timestamp, or none evidenced>
Aging: <item, age basis, source and timestamp, or unknown>
Unknown: <claims GitHub cannot establish, with missing evidence>
Next pull: <oldest bounded item meeting the start gate, evidence and timestamp,
            subject to capacity; or unknown>
Mānava decision needed: <none evidenced, or explicit decision and source>
Judgment notes: <agent/coordinator interpretations separated from facts>
Read-only boundary: No Issue, PR, label, comment, dependency, repository,
                  approval, assignment, or automation change made.
```

List multiple items when needed, but keep the report limited to flow review.
Do not silently edit status, approve work, assign ownership, create comments,
create automation, or turn the report into a private ledger.

## Stopping condition and authority boundary

Stop once the requested evidence has been read, the report contains explicit
unknowns and timestamps, and proposed next actions are stated. The report does
not authorize scope, policy, publication, architecture, handoff, merge, or
other consequential action. Mānava retains final product, architecture,
approval, and merge authority; Sutra may coordinate already-bounded routine
transitions, and Dharma, Karma, Vidya, and future candidate agents retain
their repository-defined specialist boundaries.

This skill relates records without replacing them: roadmap and milestone
provide outcome/sequencing context; an Issue is the bounded work unit; a PR is
the implementation/review artifact; and completed learning belongs in the
relevant visible Issue, PR, comment, or approved document.

## Security awareness

This read-only skill does not change browser storage, GCP snapshot integrity,
or ADC/runtime permissions. Those findings are therefore **unaffected** by
this implementation; remediation remains outside this skill and requires a
separate approved scope.
