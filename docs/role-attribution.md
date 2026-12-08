# GitHub role attribution and formal review limits

This is the canonical repository guidance for agent role attribution on GitHub.
Role labels and approved avatar images identify the project role speaking; they
do not create a separate GitHub account, identity system, authority, or
approval mechanism. Use the exact avatar asset and alt text from
`assets/avatars/manifest.json`.

GitHub continues to show the authenticated account as the comment or document
author. A labelled comment is attributed project-role content, not a formal
GitHub review event. A role label such as **Dharma** or **Karma** must not be
presented as a GitHub account, a formal review event, or Ron's approval.

Ron remains the human owner with final product, architecture, approval, and
merge authority. Dharma's architecture review and Karma's implementation
attribution are specialist role conventions only; neither replaces Ron's
authority or authorizes a merge.

## Authorship and provenance standard

Repository documents and Wiki pages written or materially revised by a project
role should carry a dated, human-readable provenance block. The block records
the public record of the contribution; it does not expose private reasoning.
Preserve the authenticated GitHub account as the author of record, even when a
role header identifies the contributing role.

Use the following fields for a new document or material revision:

- **Role:** the project role and contribution type.
- **Authenticated account:** the GitHub account that actually authored the
  commit, page, or comment.
- **Date:** the contribution or revision date in ISO-8601 form.
- **Contribution:** what was made, reviewed, or changed.
- **Public rationale:** the contemporaneous, evidence-linked reason for this
  version.
- **Craft and learning note:** a concise public account of technique,
  structure, tradeoffs, what to notice, learning carried forward, and the open
  edge. It must not claim to reveal private chain-of-thought.
- **Sources:** Issues, pull requests, repository paths, Wiki pages, or other
  references used.
- **Status:** for example draft, proposal, advisory, historical, current
  guidance, or published decision.
- **Uncertainty and limits:** unresolved questions, exclusions, and limitations.
- **Authority:** the role's bounded contribution and the human approval and
  publication limits that remain.

For a material revision, add a dated revision record rather than silently
overwriting the learning trail. Record the previous and current guidance
contexts, what changed or remained unchanged, why, the evidence snapshot, the
revision type (editorial, corrective, advisory, or new decision), and any
remaining uncertainty. Keep the historical record discoverable through Git,
Wiki history, or an explicit revision section.

Role labels must not claim a private chain-of-thought, a separate GitHub
identity, a formal GitHub review event, or Ron's approval. A read-only drift
check may report missing metadata, broken asset paths, stale usage, or
inconsistent role claims; it must not rewrite assets or documents
automatically. Do not migrate existing documents under this standard without
separate approval.
