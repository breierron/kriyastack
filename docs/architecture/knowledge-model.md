![KARMA कर्म — Karma, lemma karman. Dictionary gloss: action, work, deed, function, duty, practice. A light Wiki and document header using the Karma role icon; project metaphor: ascending steps for approved implementation.](../../assets/headers/karma-wiki-light.svg)

# Knowledge Model


Kriya Stack uses layered knowledge so agents can distinguish current authority
from helpful but unconfirmed context. Authority depends on source and
currentness, not agent confidence.

> **Role:** Karma — implementation
> **Authenticated account:** @breierron
> **Date:** 2026-12-09
> **Contribution:** Migrated the durable knowledge-model sections from Wiki page 11 into this repository document.
> **Public rationale:** Establish a repository-readable authority model while preserving the Wiki source, provenance, uncertainty, and approval boundary under Issue #106.
> **Craft and learning note:** Separated durable knowledge layers from context-dependent practices and retained source links so future revisions can distinguish guidance from evidence without exposing private reasoning.
> **Sources:** Wiki source `11-Kriya-Stack-Engineering-Principles-Agent-Knowledge` ([Issue #161](https://github.com/breierron/kriyastack/issues/161)), [Issue #106](https://github.com/breierron/kriyastack/issues/106), [Issue #67](https://github.com/breierron/kriyastack/issues/67), [Issue #77](https://github.com/breierron/kriyastack/issues/77), [role-attribution guidance](../role-attribution.md)
> **Status:** Current repository guidance
> **Uncertainty and limits:** External link behavior and later proposal acceptance remain subject to their source records; application behavior is out of scope.
> **Authority:** Karma implemented Mānava-approved scope; repository guidance does not replace Mānava's human approval, publication, or merge authority.
> **Scope:** Agent knowledge and context architecture
> **Recorded:** 2026-12-09
> **Related Issues:** [#106](https://github.com/breierron/kriyastack/issues/106), [#67](https://github.com/breierron/kriyastack/issues/67), [#77](https://github.com/breierron/kriyastack/issues/77)
> **Boundary:** This document records guidance only; it does not authorize runtime changes, agent creation, automation, security remediation, or publication beyond approved work.
> **Initial Security Review:** [Initial Security Review record](https://github.com/breierron/kriyastack/wiki/51-Kriya-Stack-Security-Review-Initial-2026-12-07)
> - Browser `localStorage` contains unencrypted personal workout and Strava-derived data — **unaffected**.
> - GCP snapshot integrity metadata is not independently authenticated — **unaffected**.
> - ADC permissions depend on the runtime environment and are not independently constrained by application code — **unaffected**.
> **Owner:** Vidya
> **Reviewers:** Dharma / Mānava
> **Review cadence:** When related guidance changes, and at other defined review points
> **Authority:** Mānava retains final product, architecture, publication, approval, and merge authority

## Knowledge layers

1. **Authoritative project records:** current repository files, approved Issue
   comments, pull requests, and published Wiki pages. Wiki pages are
   documented records, but do not override repository instructions, Issue
   approval, or Mānava's authority.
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
behavior, `.github/skills` provides reusable workflow guidance, and Mānava's
explicit same-Issue approval authorizes bounded implementation or publication
under the current project process. See the repository's
[role-attribution guidance](../role-attribution.md).

The public [Ceremonies library](https://github.com/breierron/kriyastack/wiki/Ceremonies)
links to [Standups](https://github.com/breierron/kriyastack/wiki/Standups).
Entries distill evidence and point to its authoritative records; they do not
replace those records. The [standup skill](../../.github/skills/flow-review-standup/SKILL.md)
loads the [copy-ready standup template](../ceremonies/standup-template.md)
directly when publishing and does not read old entries.

> **Revision (2026-12-11, additive):** Karma (`@breierron`) added the
> ceremony pointers under [#170](https://github.com/breierron/kriyastack/issues/170);
> the authority model and historical records are unchanged.

## Source

- [Custom instructions for GitHub Copilot](https://docs.github.com/en/copilot/concepts/prompting-and-context/custom-instructions)
- [Customize Copilot for your project](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-copilot-overview)
- [Role attribution guidance](../role-attribution.md)
