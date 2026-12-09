![KARMA कर्म — Karma, lemma karman. Dictionary gloss: action, work, deed, function, duty, practice. A light Wiki and document header using the Karma role icon; project metaphor: ascending steps for approved implementation.](../../assets/headers/karma-wiki-light.svg)

# Cost-Aware Workflows

> **Status:** Current repository guidance
> **Scope:** Cost-aware agentic workflows
> **Authority:** Guidance; does not approve spending or introduce services.
> **Recorded:** 2026-12-09
> **Provenance:** Durable sections of [Wiki page 16](https://github.com/breierron/kriyastack/wiki/16-Kriya-Stack-Engineering-Principles-Cost-Aware-Workflows), migrated under approved [Issue #106](https://github.com/breierron/kriyastack/issues/106); source publication provenance includes Issue #67 and Wiki commit `0082f14`.
> **Related Issues:** [#106](https://github.com/breierron/kriyastack/issues/106), [#67](https://github.com/breierron/kriyastack/issues/67), [#77](https://github.com/breierron/kriyastack/issues/77)
> **Remaining uncertainty:** Pricing, allowances, credits, multipliers, quotas, and budget behavior are time-sensitive.
> **Boundary:** This document records stopping and decision principles only; it does not select models, authorize spending, create services, or bypass approval, security review, validation, or merge authority.
> **Initial Security Review:** Unaffected — browser `localStorage` privacy; independent GCP snapshot-integrity authentication; ADC/runtime permission boundaries.

Cost awareness is part of workflow design, not an after-the-fact billing
exercise. Before invoking an agent, define the smallest useful question or
change, expected evidence, and stopping condition.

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
