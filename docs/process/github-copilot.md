![KARMA कर्म — Karma, lemma karman. Dictionary gloss: action, work, deed, function, duty, practice. A light Wiki and document header using the Karma role icon; project metaphor: ascending steps for approved implementation.](../../assets/headers/karma-wiki-light.svg)

# GitHub and Copilot

> **Status:** Current repository guidance
> **Scope:** GitHub and Copilot platform practices
> **Authority:** Repository guidance; does not change agent behavior or platform configuration.
> **Recorded:** 2026-12-09
> **Provenance:** Durable sections of [Wiki page 14](https://github.com/breierron/kriyastack/wiki/14-Kriya-Stack-Engineering-Principles-GitHub-Copilot), migrated under approved [Issue #106](https://github.com/breierron/kriyastack/issues/106); source publication provenance includes Issue #67 and Wiki commit `0082f14`.
> **Related Issues:** [#106](https://github.com/breierron/kriyastack/issues/106), [#67](https://github.com/breierron/kriyastack/issues/67), [#77](https://github.com/breierron/kriyastack/issues/77)
> **Remaining uncertainty:** GitHub and Copilot capabilities and plan availability change over time; recheck current product behavior before relying on it.
> **Boundary:** This document records local delivery guidance only; it does not configure GitHub/Copilot, create agents or automation, or authorize implementation or merge.
> **Initial Security Review:** Unaffected — browser `localStorage` privacy; independent GCP snapshot-integrity authentication; ADC/runtime permission boundaries.

Kriya Stack uses GitHub and Copilot as a platform for creating software.
GitHub is the system of record for consequential work. Copilot and its agents
are bounded collaborators that inspect context, refine work, research,
implement approved changes, and prepare reviews.

## Traceable work

1. **Issue:** captures the problem, intended outcome, acceptance criteria,
   constraints, and unresolved questions.
2. **Repository guidance:** records durable conventions, boundaries, agent
   responsibilities, and testing instructions.
3. **Pull request:** contains the proposed implementation, linked Issue,
   validation evidence, review discussion, and remaining risks.
4. **Merge:** occurs only after human review and the final human merge
   decision.

Local tools perform edits and tests, but local conversations and files are not
the system of record for consequential decisions.

## Roles and authority

Agents may research, refine, implement approved work, review, and prepare
documentation within a bounded role. Agent comments and avatars identify
project-role content; they do not create separate GitHub identities or formal
human approvals. Agent-generated code and reviews remain subject to normal
validation and do not substitute for human review or merge authority.

Internal development guidance—`.github/agents`, `.github/skills`, repository
instructions, Issues, pull requests, and Wiki pages—is not application
runtime behavior and must remain separate from the product.

## Durable principles

- Keep consequential decisions and implementation history in GitHub.
- Use small, reviewable changes linked to bounded work.
- Preserve human approval and merge authority.
- Treat agents as advisory collaborators with explicit scopes.
- Separate development tooling from application runtime behavior.

## Context-dependent practice

Current role names and exact responsibilities may evolve. A trivial change may
not need an Issue, and automatic Copilot review may be useful without being
required.

## Sources

- [Tracking your work with issues](https://docs.github.com/en/issues/tracking-your-work-with-issues)
- [About pull requests](https://docs.github.com/en/pull-requests/get-started/about-pull-requests)
- [Custom instructions for GitHub Copilot](https://docs.github.com/en/copilot/concepts/prompting-and-context/custom-instructions)
- [Using GitHub Copilot code review](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/use-code-review)
