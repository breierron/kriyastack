![KARMA कर्म — Karma, lemma karman. Dictionary gloss: action, work, deed, function, duty, practice. A light Wiki and document header using the Karma role icon; project metaphor: ascending steps for approved implementation.](../../assets/headers/karma-wiki-light.svg)

# Cost-Aware Workflows


Cost awareness is part of workflow design, not an after-the-fact billing
exercise. Before invoking an agent, define the smallest useful question or
change, expected evidence, and stopping condition.

> **Role:** Karma — implementation
> **Authenticated account:** @breierron
> **Date:** 2026-12-09
> **Contribution:** Migrated the durable cost-aware workflow principles from Wiki page 16 into this repository document.
> **Public rationale:** Make bounded, measurable, and safe stopping practices available without selecting models or authorizing spending.
> **Craft and learning note:** Distinguished durable cost principles from time-sensitive pricing and quota details so the guidance remains useful without pretending current product values are permanent.
> **Sources:** Wiki source `16-Kriya-Stack-Engineering-Principles-Cost-Aware-Workflows` ([Issue #161](https://github.com/breierron/kriyastack/issues/161)), [Issue #106](https://github.com/breierron/kriyastack/issues/106), [Issue #67](https://github.com/breierron/kriyastack/issues/67), [Issue #77](https://github.com/breierron/kriyastack/issues/77), [role-attribution guidance](../role-attribution.md)
> **Status:** Current repository guidance
> **Uncertainty and limits:** Pricing, allowances, credits, multipliers, quotas, and budget behavior are time-sensitive; operational choices are out of scope.
> **Authority:** Karma implemented Mānava-approved scope; this guidance does not approve spending, introduce services, or bypass human authority.
> **Scope:** Cost-aware agentic workflows
> **Recorded:** 2026-12-09
> **Related Issues:** [#106](https://github.com/breierron/kriyastack/issues/106), [#67](https://github.com/breierron/kriyastack/issues/67), [#77](https://github.com/breierron/kriyastack/issues/77)
> **Boundary:** This document records stopping and decision principles only; it does not select models, authorize spending, create services, or bypass approval, security review, validation, or merge authority.
> **Initial Security Review:** [Initial Security Review record](https://github.com/breierron/kriyastack/wiki/51-Kriya-Stack-Security-Review-Initial-2026-12-07)
> - Browser `localStorage` contains unencrypted personal workout and Strava-derived data — **unaffected**.
> - GCP snapshot integrity metadata is not independently authenticated — **unaffected**.
> - ADC permissions depend on the runtime environment and are not independently constrained by application code — **unaffected**.
> **Owner:** Vidya
> **Reviewers:** Sutra / Dharma / Mānava
> **Review cadence:** When related guidance changes, and at other defined review points
> **Authority:** Mānava retains final product, architecture, publication, approval, and merge authority

## Practical guidance

- Keep Issues and context focused.
- Search the repository before broad external research.
- Use small, composable tasks.
- Prefer deterministic tools and tests where they are sufficient.
- Use lower-cost capability for routine work when quality is adequate.
- Escalate to stronger models or deeper workflows only when difficulty or risk
  warrants it.
- Set explicit iteration, time, and tool-call limits.
- Require human checkpoints before consequential actions.

Measure latency, premium requests, tool usage, retries, review effort, and
rework as well as monetary cost. A cheaper workflow that creates unsafe or
low-quality output is not cost-effective.

Budgets and limits should fail safely by stopping or requesting human
direction, never by silently broadening scope. Never trade required approval
or validation for lower cost.

## Durable principles

- Optimize total value, not model price alone.
- Bound work before execution.
- Escalate capability only when justified.
- Measure retries, rework, latency, and human effort.
- Set stopping conditions and safe failure behavior.
- Never trade required approval or validation for lower cost.

## Context-dependent practice

Copilot allowances, model multipliers, budgets, quotas, and billing categories
vary by plan and date. Exact model-routing policies and budgets remain
configuration choices rather than durable architecture principles.

## Sources

- [GitHub Copilot billing and usage](https://docs.github.com/en/copilot/concepts/billing-and-usage)
- [Models and pricing for GitHub Copilot](https://docs.github.com/en/copilot/reference/copilot-billing/models-and-pricing)
- [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)
