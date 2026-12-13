# GitHub role attribution and formal review limits

![SŪTRA सूत्र — thread / connecting line. A light Wiki and document header using the Sūtra thread icon.](../assets/headers/sutra-wiki-light.svg)

This is the canonical repository guidance for agent role attribution on GitHub.
Role labels and approved avatar images identify the project role speaking; they
do not create a separate GitHub account, identity system, authority, or
approval mechanism. Use the exact avatar asset and alt text from
`assets/avatars/manifest.json`.

GitHub continues to show the authenticated account as the comment or document
author. A labelled comment is attributed project-role content, not a formal
GitHub review event. A role label such as **Dharma** or **Karma** must not be
presented as a GitHub account, a formal review event, or Mānava's approval.

Mānava remains the human owner with final product, architecture, approval, and
merge authority. Dharma's architecture review and Karma's implementation
attribution are specialist role conventions only; neither replaces Mānava's
authority or authorizes a merge.

For every Kriya agent acting as a PR reviewer, that reviewer's own
[regular PR comment](../.github/skills/github-pull-request-lifecycle/SKILL.md#reviewer-owned-pr-record)
is the record of their advisory review. Sūtra verifies the comment for the
required role, scope, and current commit before reporting the review complete.
A specialist's review does not stand in for Dharma's required review.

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
identity, a formal GitHub review event, or Mānava's approval. A read-only drift
check may report missing metadata, broken asset paths, stale usage, or
inconsistent role claims; it must not rewrite assets or documents
automatically. Do not migrate existing documents under this standard without
separate approval.

## Surface-specific header guidance

Use the wide dark header for GitHub comments and the wide light header that
matches the publishing surface for repository and Wiki documents:

- **GitHub comments:** use the role's `*-github-dark.svg` header. Start with
  the readable role label and use GitHub-supported HTML:

  ```markdown
  <img src="https://raw.githubusercontent.com/breierron/kriyastack/main/assets/headers/karma-github-dark.svg" alt="KARMA कर्म — Karma, lemma karman. Dictionary gloss: action, work, deed, function, duty, practice. A dark GitHub and comment header using the Karma role icon; project metaphor: ascending steps for approved implementation.">
  **Karma** — implementation update.
  ```

- **Repository and Wiki documents:** prefer the role's light
  `*-wiki-light.svg` header. Follow it with the provenance fields above so
  contribution, sources, status, and authority remain readable as text.

The image is supplemental: meaningful `alt` text must identify the role, and
the nearby Markdown role label must remain understandable without images. Use
the exact manifest alt text. Use Mānava, Sūtra, and Vidyā for display names;
keep the existing selectors, filenames, and asset URLs unchanged. Older
posts keep their original text and markup, but images fetched from a shared
URL on `main` can show the refreshed header. The wide dark header is the standard
GitHub/comment byline; use the direct square PNG only as a rendering fallback.
Do not imply that a role label changes the authenticated account, approval,
formal-review, or merge boundaries.

### Writing agent GitHub comments

Keep the approved header image first and the readable role label beneath it.
Lead with what happened and say who needs to do what next, or say no action is
needed. One sentence can be enough for a routine update. When writing directly
to Mānava, talk to him like a teammate: say plainly what you need him to decide
or do, and why. Put links and supporting detail below the opening.

**Routine update:**

```markdown
<img src="https://raw.githubusercontent.com/breierron/kriyastack/main/assets/headers/karma-github-dark.svg" alt="KARMA कर्म — Karma, lemma karman. Dictionary gloss: action, work, deed, function, duty, practice. A dark GitHub and comment header using the Karma role icon; project metaphor: ascending steps for approved implementation.">

**Karma** — The docs checks passed. No action is needed right now.

Checks: role attribution and skill guidance.
```

**Direct request for a decision:**

```markdown
<img src="https://raw.githubusercontent.com/breierron/kriyastack/main/assets/headers/sutra-github-dark.svg" alt="SŪTRA सूत्र — thread / connecting line. A dark GitHub and comment header using the Sūtra thread icon.">

**Sūtra** — Ron, the draft scope is ready. Could you decide whether to approve it on this Issue so I know whether to route the work?

The draft changes the instructions only, not the workflow. The other start checks still apply.
```

For reviewer-owned PR comments, keep the
[structured review record](../.github/skills/github-pull-request-lifecycle/SKILL.md#reviewer-owned-pr-record)
immediately after the image, in its existing order and format. The record
already gives the verdict, reviewed commit, scope, and next action. Put any
conversational opening after the record and its blank separator, not before or
inside it. Longer reviews can use headings or lists below the record. Keep the
findings (including which are blocking), validation and its limits, and the
distinction that the verdict is advisory and Mānava alone decides whether to
merge.

### Representative repository-document example

The light header above is a representative repository-document use. A
materially revised document can continue with a concise, readable block:

```text
Role: Karma — implementation
Authenticated account: @breierron
Date: 2026-12-09
Contribution: Updated role-attribution presentation guidance.
Sources: Issue #100 and docs/role-attribution.md
Status: current guidance
Authority: Implemented Mānava-approved scope; Mānava retains publication, approval,
and merge authority.
```

The authenticated account remains the author of record. Headers identify
project-role presentation only; they do not create a separate account,
approval, review, or merge mechanism.

## Revision record

- **Role:** Karma — implementation
- **Authenticated PR author:** @breierron ([PR #181](https://github.com/breierron/kriyastack/pull/181))
- **Initial commit attribution:** GitHub records `github-actions[bot]` as author and committer of [`0ae3235`](https://github.com/breierron/kriyastack/commit/0ae32351795bed867349014666265678c483a5a6).
- **Date:** 2026-12-13
- **Contribution:** Added a shared writing default and examples for agent Issue and PR comments.
- **Public rationale:** Apply the owner's [decision on #167](https://github.com/breierron/kriyastack/issues/167#issuecomment-7678276031) so readers can find the outcome and next action without losing the supporting evidence.
- **Craft and learning note:** Separate the short opening from the evidence; for reviews, keep the structured record first so clearer prose does not disrupt verification.
- **Sources:** [#167 research and decision](https://github.com/breierron/kriyastack/issues/167), [#180 implementation scope](https://github.com/breierron/kriyastack/issues/180), and [same-Issue approval](https://github.com/breierron/kriyastack/issues/180#issuecomment-7678295185).
- **Status:** Editorial revision of the shared guidance; existing attribution and review formats are unchanged.
- **Uncertainty and limits:** The examples illustrate the default; they do not measure readability or revise historical comments.
- **Authority:** Karma implemented the approved scope; Mānava retains approval, publication, and merge authority.
