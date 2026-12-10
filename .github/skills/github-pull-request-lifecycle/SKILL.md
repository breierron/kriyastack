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

## Before opening a pull request

- Confirm the work has explicit approval on the same relevant Issue from
  authenticated `@breierron` account, matching the current scope and
  acceptance criteria.
- Do not treat assignment, labels, discussion, a handoff, or invoking this
  skill as authorization for implementation or another consequential write.
- Keep the branch and pull request focused on the approved scope.
- Link the pull request to its Issue, using `Closes #<number>` when appropriate.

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
Dharma review of the current revision before presenting it to Mānava. Dharma is
the architecture and engineering review role, not the human approver.

If Dharma requests changes, make the smallest bounded correction on the same
branch, rerun relevant validation, and route the updated revision to Dharma
again. The review loop allows at most three Dharma review cycles after the
initial pull-request update, including the first review. Do not start a fourth
cycle under the same authorization. If cycle three still requires changes or
feedback is ping-ponging, stop and escalate the unresolved findings and cycle
history to Mānava.

## Merge authority

Once Dharma approves the settled pull request, present it to Mānava for their own
review and merge decision. Mānava retains final product, architecture, approval,
and merge authority. This skill never authorizes a merge.

This guidance does not provide automatic Issue or pull-request monitoring or
triggers, and it does not imply that a skill invocation or handoff monitors
GitHub automatically.
