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

## Before opening a pull request

- Confirm the work has explicit approval on the same relevant Issue from
  Ron's GitHub account, `@breierron`, matching the current scope and
  acceptance criteria.
- Do not treat assignment, labels, discussion, a handoff, or invoking this
  skill as authorization for implementation or another consequential write.
- Keep the branch and pull request focused on the approved scope.
- Link the pull request to its Issue, using `Closes #<number>` when appropriate.

## Pull-request contents and validation

Describe what changed, why it changed, how it was validated, assumptions,
limitations, risks, and any architectural questions for Dharma or Ron.
Run the relevant automated tests and available lint, static-analysis, and
build checks. Report unavailable checks honestly; do not weaken validation to
make a pull request pass.

### Optional implementation handoff/evidence checklist

When useful, an implementation handoff or pull-request description may briefly
record:

- Issue and approved scope;
- same-Issue Ron approval verified;
- validation performed and limitations;
- applicable security status for each finding;
- current commit and pull request;
- Dharma's conclusion; and
- Ron's remaining decision.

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
  Ron's same-Issue approval, and are the only basis for authorized scope.

Neither memory nor Chronicle output authorizes implementation, publication,
approval, or merging.

For code or configuration that can change browser storage, GCP snapshot
integrity, or ADC/runtime permissions, link the
[Initial Security Review](https://github.com/breierron/kriyastack/wiki/Initial-Securtity-Review)
and record one status for each finding:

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

After Karma creates or updates an implementation pull request, Sutra routes
Dharma review of the current revision before presenting it to Ron. Dharma is
the architecture and engineering review role, not the human approver.

If Dharma requests changes, make the smallest bounded correction on the same
branch, rerun relevant validation, and route the updated revision to Dharma
again. The review loop allows at most three Dharma review cycles after the
initial pull-request update, including the first review. Do not start a fourth
cycle under the same authorization. If cycle three still requires changes or
feedback is ping-ponging, stop and escalate the unresolved findings and cycle
history to Ron.

## Merge authority

Once Dharma approves the settled pull request, present it to Ron for his own
review and merge decision. Ron retains final product, architecture, approval,
and merge authority. This skill never authorizes a merge.

This guidance does not provide automatic Issue or pull-request monitoring or
triggers, and it does not imply that a skill invocation or handoff monitors
GitHub automatically.
