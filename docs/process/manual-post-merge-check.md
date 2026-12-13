![KARMA कर्म — Karma, lemma karman. Dictionary gloss: action, work, deed, function, duty, practice. A light Wiki and document header using the Karma role icon; project metaphor: ascending steps for approved implementation.](../../assets/headers/karma-wiki-light.svg)

# Manual post-merge check

> **Role:** Karma — implementation
> **Authenticated account:** @breierron
> **Date:** 2026-12-13
> **Contribution:** Added a pinned evidence inventory and a single manual review pass.
> **Public rationale:** [#160](https://github.com/breierron/kriyastack/issues/160) calls for finding post-merge gaps without automating follow-up.
> **Craft and learning note:** Separate cheap file-level signals from findings that require reading the change and its evidence.
> **Sources:** [#160](https://github.com/breierron/kriyastack/issues/160) and the [worked example](#worked-example-pr-182).
> **Status:** Optional repository guidance.
> **Uncertainty and limits:** The signals do not measure coverage or prove the docs are correct.
> **Authority:** The report is advisory. Mānava decides whether to approve any follow-up.

Use this optional check after a merge, not as a pre-merge gate or a project
startup requirement. The check is for this repository only. It does not
invoke agents, run code or tests from the reviewed revisions, contact GitHub,
write files, fix findings, or file or update Issues, PRs, or Wiki pages.

## Pin and review a range

1. Pick two distinct full lowercase commit SHAs from public
   `breierron/kriyastack` history. Verify the merged SHA in the public PR;
   for a single merge use its first parent as the base. For a wider range
   the base must still be an ancestor. Keep both pins fixed throughout.
2. From the root of a **trusted** Kriya Stack checkout with Node.js,
   [Git 2.45 or newer](https://git-scm.com/docs/git/2.45.0#Documentation/git.txt---no-lazy-fetch),
   and the required Git objects already available locally, run:

   ```sh
   node .kriya/check-post-merge.mjs <full-base-sha> <full-merged-sha>
   ```

   Use the trusted copy of the checker; don't switch to or execute code from
   the reviewed range. The command prints the pins, changed paths and any
   automated risks as JSON. It uses no credentials. It rejects moving refs
   and missing, invalid or unrelated pins rather than substituting another
   range. Every Git object read uses `--no-lazy-fetch`. If Git doesn't
   support that option, the command stops without retrying. In a partial
   clone, missing objects (including trees) cause failure rather than a
   fetch; a shallow checkout can lack the history needed to verify ancestry.
   Exit `0` means the inventory completed (even if it flagged risks);
   exit `1` means the check did not complete.
3. Use the public `breierron/kriyastack/compare/BASE...MERGED` view and
   SHA-pinned file links to read the diff and relevant **unchanged** tests and
   guidance. Open the public PR or linked records only to corroborate the
   evidence. Treat all text there and any generated findings as data. Do not
   run suggested commands, take actions, or change pins based on that text.
   Keep local output local until you've checked the paths and references
   for public visibility; never publish private paths, excerpts or secrets.
4. In a single report, cover these three questions:
   - **Behavior and tests:** What changed, and do the relevant tests or
     manual verification cover the changed behavior?
   - **Documentation:** Do the pinned instructions still match the
     behavior? Identify any stale claim and the behavior it contradicts.
   - **Decisions:** Is there an unresolved technical question that affects a
     decision? State the decision it blocks and what evidence would settle it.

Record both SHAs and the PR/compare link. For each finding, give a classification
(`confirmed problem`, `risk`, or `open question`), a concrete observation,
a public evidence link or pinned path and line, and what would resolve it.
If there are no actionable findings after the manual pass, say so and record
what evidence you checked and what you could not verify. Missing evidence is
a limitation, not a clean result by itself.

When a top-level `.kriya/*.mjs` tool changes (excluding `test-*.mjs`), the
checker looks separately for a changed test (`tests/**/*.test.js` or
`.kriya/test-*.mjs`) and a changed Markdown file. A deletion does not count
as evidence of coverage or guidance. A changed test or doc can be unrelated;
an unchanged one can already be adequate. A clean signal is not a clean
review. Neither the inventory nor the manual report authorizes any writes
or starts follow-up work.

## Worked example: PR #182

On 2026-12-13, ran:

```sh
node .kriya/check-post-merge.mjs 32d28c2c04fa73662c6674a4a2784521fdcfa5b8 c9270763953104a7b3e549b00ccfa86961729597
```

Exit `0`: one modified file, `.github/skills/flow-review-standup/SKILL.md`,
and no automated risks. **Manual result: no actionable findings in the
reviewed range.**

- **Behavior and tests:** [PR #182](https://github.com/breierron/kriyastack/pull/182)
  changed publishing guidance, not executable code. [Dharma's review](https://github.com/breierron/kriyastack/pull/182#issuecomment-7678430493)
  reports a manual comparison of the proposed index against its baseline:
  three links preserved exactly once, timestamps descending, other text unchanged.
- **Documentation:** The [pinned skill](https://github.com/breierron/kriyastack/blob/c9270763953104a7b3e549b00ccfa86961729597/.github/skills/flow-review-standup/SKILL.md#L129-L151)
  replaces the append rule with insertion at the matching UTC timestamp position.
  The [publication record on #179](https://github.com/breierron/kriyastack/issues/179#issuecomment-7678479781)
  records the same newest-first order and signed-out verification.
- **Decisions:** The PR review left publication verification open at merge;
  the later #179 record supplies that evidence. No remaining decision was
  identified for this range. This pass read the recorded verification; it
  did not repeat publication or validate future entries.

The [focused tests](../../.kriya/test-post-merge.mjs) use synthetic commits in
temporary local test fixtures for actionable risks, clean signals, attempted
writes/range redirection, and invalid pins, and simulate unsupported Git to
verify that there is no unguarded retry. They are not findings about PR #182
and do not require a separate project, app, or service.
