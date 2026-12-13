---
name: flow-review-standup
description: Use on demand to report a timestamped Kanban snapshot, with a public Wiki summary for an explicit human standup unless read-only.
---

# Flow review / standup

This is a callable snapshot over the repository's existing GitHub-centered
Kanban evidence. Invoke it on demand; it is not a scheduled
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
flow review or standup. Choose the mode before reading evidence:

- An explicit human `standup` requests the chat report and, by default, one
  distilled public Wiki entry. A coordinator can relay that current request;
  its own invocation is not evidence that a human requested it.
- `standup read-only`, a flow-review request without an explicit human
  standup request, and every agent-only or ambiguous trigger return the same
  report without any Wiki read or write.

Use only relevant current evidence from:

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

Return this bounded chat report in every mode:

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
Change boundary: No Issue, PR, label, comment, dependency, source repository,
                 approval, assignment, or automation change made.
Wiki: <confirmed entry link, or “Not published — <reason>; report is in chat.”>
```

List multiple items when needed, but keep the report limited to flow review.
Do not include out-of-scope evidence in either output.
Do not silently edit status, approve work, assign ownership, create comments,
create automation, or turn the report into a private ledger.
In read-only modes, return the report and stop here; do not load the template.

## Public Wiki summary

[Mānava’s approval on #170](https://github.com/breierron/kriyastack/issues/170#issuecomment-7635362237)
covers this bounded publication from explicitly human-invoked standups that
pass the following check. No per-entry approval is needed. It does not cover
agent-only, scheduled, or historical publication.

1. Read the [copy-ready standup template](../../../docs/ceremonies/standup-template.md)
   directly. It includes the shared core and the standup-specific fields in
   one read. Do not load the Wiki library, old reports, chat history, other
   templates, or the local ceremony-trail contract. If the template cannot
   be read, return chat only.
2. Build the public draft from scratch from relevant evidence independently
   confirmed public, not by redacting the chat report. Do not fetch
   private, local, or token-bearing URLs to test them. For candidate
   public sources, check each exact URL **signed out**, without cookies,
   authorization headers, or GitHub credentials (for example `curl -q`
   with no auth or cookie options).
   Inspect the final destination and content; a successful response, login
   redirect, generic index, or visibility via signed-in `gh` proves nothing
   by itself. Each material claim, including a scoped negative or unknown,
   must be supported by what that public source actually shows at the
   snapshot. A proposal is not an approved decision.
3. Before any Wiki write, inspect the **exact outgoing Markdown and every
   link**, including its title, scope, dates, alt text, backlinks, and
   proposed index addition. Omit private-derived facts even when
   paraphrased, transcripts, credentials, local paths, and restricted or
   unverifiable links. Put no private topic into an “unknown” placeholder;
   preserve material unknowns about the remaining public evidence. Link to
   the original Issues and PRs rather than copying their records.
   If a meaningful, accurate entry cannot be supported entirely by public,
   publication-safe evidence, make zero Wiki writes. Never send private
   evidence to another service to check it. Repeat this preflight if the
   outgoing text or links change.

### Write and confirm only the current entry

Keep entries in each per-type ceremony index, including indexes for future
ceremony types, ordered by entry timestamp from newest to oldest.

- Use only `https://github.com/breierron/kriyastack.wiki.git`. Discover its
  default branch with `git ls-remote --symref <wiki-remote> HEAD`; do not
  infer it from the source repository. Use a fresh temporary Git checkout
  without reading unrelated pages: clone with `--no-checkout --depth=1
  --filter=blob:none`, fetch only the index page blob on demand with
  `git cat-file -s HEAD:Standups.md`, seed Git's staging index with
  `git read-tree HEAD`, and check out only `Standups.md` with
  `git checkout -- Standups.md`. If targeted access is unavailable, stop
  with the chat report.
- Create one new `Standup-YYYY-MM-DD-HHmmssZ.md` page using the UTC snapshot
  time. Use `git ls-tree HEAD -- <page>` to check for collisions; do not
  overwrite any existing page. Insert one entry link in `Standups.md`
  under `## Entries` in descending UTC snapshot timestamp order. Place it
  first if it is the newest; otherwise insert it at its timestamp position.
  Preserve every existing link and leave the rest of the index unchanged.
  Inspect only that index to place the link, not any of its prior entries.
  Use the full `https://github.com/breierron/kriyastack/wiki/<page-slug>`
  URL (without `.md`) for that link. The new link must point to the exact
  new page in the same commit, and the entry must link back to the public
  Standups index. Do not publish if the index is missing or unexpected.
- Explicitly stage only the two paths. Inspect the staged diff and check
  that it contains only the exact preflighted page and single index
  addition (with the matching target), no other changes. Commit them
  together and push normally to the Wiki’s discovered default branch.
  Do not force-push, change access or credentials, retry ambiguous writes,
  or use a different destination.
- Confirm the remote default branch contains the commit and verify the
  exact reader-facing page and index without signing in: check the
  entry’s expected title and content and the index’s link to it, not
  merely the status code. Only then return the entry link in chat. If access, the
  write, or confirmation fails, return the report and say publication was
  not confirmed; a failed confirmation after a push is not proof of no write.

## Stopping condition and authority boundary

Stop once the requested evidence has been read, the report contains explicit
unknowns and timestamps, proposed next actions are stated, and the Wiki
result is reported. Beyond the explicit #170 publication boundary, the report
does not authorize scope, policy, publication, architecture, handoff, merge, or
other consequential action. Mānava retains final product, architecture,
approval, and merge authority; Sūtra may coordinate already-bounded routine
transitions, and Dharma, Karma, Vidyā, and future candidate agents retain
their repository-defined specialist boundaries.

This skill relates records without replacing them: roadmap and milestone
provide outcome/sequencing context; an Issue is the bounded work unit; a PR is
the implementation/review artifact; and the Wiki summary is a pointer to
those records, not another ledger.

## Security awareness

This ceremony does not change browser storage, GCP snapshot integrity,
or ADC/runtime permissions. Those findings are therefore **unaffected** by
this implementation; remediation remains outside this skill and requires a
separate approved scope.
