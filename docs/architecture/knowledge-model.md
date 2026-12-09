![KARMA कर्म — Karma, lemma karman. Dictionary gloss: action, work, deed, function, duty, practice. A light Wiki and document header using the Karma role icon; project metaphor: ascending steps for approved implementation.](../../assets/headers/karma-wiki-light.svg)

# Knowledge Model

> **Status:** Current repository guidance
> **Scope:** Agent knowledge and context architecture
> **Authority:** Repository guidance; approved Issues and Ron's authority control implementation and publication.
> **Recorded:** 2026-12-09
> **Provenance:** Durable sections of [Wiki page 11](https://github.com/breierron/kriyastack/wiki/11-Kriya-Stack-Engineering-Principles-Agent-Knowledge), migrated under approved [Issue #106](https://github.com/breierron/kriyastack/issues/106); source publication provenance includes Issue #67 and Wiki commit `0082f14`.
> **Related Issues:** [#106](https://github.com/breierron/kriyastack/issues/106), [#67](https://github.com/breierron/kriyastack/issues/67), [#77](https://github.com/breierron/kriyastack/issues/77)
> **Remaining uncertainty:** External link behavior and later proposal acceptance remain subject to their source records.
> **Boundary:** This document records guidance only; it does not authorize runtime changes, agent creation, automation, security remediation, or publication beyond approved work.
> **Initial Security Review:** Unaffected — browser `localStorage` privacy; independent GCP snapshot-integrity authentication; ADC/runtime permission boundaries.

Kriya Stack uses layered knowledge so agents can distinguish current authority
from helpful but unconfirmed context. Authority depends on source and
currentness, not agent confidence.

## Knowledge layers

1. **Authoritative project records:** current repository files, approved Issue
   comments, pull requests, and published Wiki pages. Wiki pages are
   documented records, but do not override repository instructions, Issue
   approval, or Ron's authority.
2. **Reusable repository guidance:** `README.md`, `docs/`, `.github/agents`,
   `.github/skills`, and applicable custom instructions.
3. **Task context:** the current Issue, pull request, files, tests,
   constraints, and explicit user request.
4. **External evidence:** current official documentation, standards, and other
   clearly identified sources.
5. **Agent output:** research, recommendations, summaries, and drafts that
   remain advisory until accepted into an authoritative record.

Agents should resolve conflicts by checking the current authoritative record.
Memory, prior summaries, and handoffs are leads rather than proof. Guidance
should be specific enough to guide work without silently governing unrelated
tasks.

## Durable and contextual knowledge

Durable principles include approval, security, separation of concerns,
evidence, and review. Context-dependent practices include current agent names,
file paths, test commands, model choices, pricing, and product features.
Keeping those categories distinct reduces stale guidance and makes updates
safer.

Keep internal development guidance separate from product behavior. Application
behavior must not be inferred from agent instructions unless the repository
explicitly documents that connection. Prefer small, composable knowledge
layers and update stale guidance when the underlying project changes.

## Context-dependent repository practice

`README.md` provides project orientation, `.github/agents` defines role
behavior, `.github/skills` provides reusable workflow guidance, and Ron's
explicit same-Issue approval authorizes bounded implementation or publication
under the current project process. See the repository's
[role-attribution guidance](../role-attribution.md).

## Source

- [Custom instructions for GitHub Copilot](https://docs.github.com/en/copilot/concepts/prompting-and-context/custom-instructions)
- [Customize Copilot for your project](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-copilot-overview)
- [Role attribution guidance](../role-attribution.md)
