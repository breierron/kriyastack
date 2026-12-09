![KARMA कर्म — Karma, lemma karman. Dictionary gloss: action, work, deed, function, duty, practice. A light Wiki and document header using the Karma role icon; project metaphor: ascending steps for approved implementation.](../../assets/headers/karma-wiki-light.svg)

# Agentic Workflow Boundaries

> **Status:** Current repository guidance
> **Scope:** Agentic engineering stack principles and workflow boundaries
> **Authority:** Guidance bounded by repository decisions and approved work; Ron retains final authority.
> **Recorded:** 2026-12-09
> **Provenance:** Durable sections of [Wiki page 13](https://github.com/breierron/kriyastack/wiki/13-Kriya-Stack-Engineering-Principles-Agentic-Stacks), migrated under approved [Issue #106](https://github.com/breierron/kriyastack/issues/106); source publication provenance is the 2026-12-07 Wiki record.
> **Related Issues:** [#106](https://github.com/breierron/kriyastack/issues/106), [#77](https://github.com/breierron/kriyastack/issues/77)
> **Remaining uncertainty:** Exact thresholds, retention periods, budgets, and evaluation pass rates remain future Kriya Stack decisions.
> **Boundary:** This document defines principles only; it does not create agents, automation, credentials, runtime behavior, infrastructure, or security remediation.
> **Initial Security Review:** Unaffected — browser `localStorage` privacy; independent GCP snapshot-integrity authentication; ADC/runtime permission boundaries.

Build the smallest, most understandable system that reliably solves the task.
Use ordinary code or a predefined workflow when predictable; introduce agent
autonomy only when dynamic reasoning or tool selection provides demonstrated
benefit that justifies additional cost, latency, complexity, and risk.

## Roles and authority

Every agent needs a bounded purpose, inputs, tools, data access, outputs,
limits, prohibited actions, stopping conditions, and escalation path.
Coordination, implementation, review, and approval remain separate concerns.
Delegation, assignment, passing tests, or another agent's review is not
approval. Sutra coordinates, Dharma reviews, Karma implements approved work,
Vidya researches, and Ron retains final product, architecture, publication,
approval, and merge authority.

## Workflow design and human oversight

Prefer deterministic workflows for predictable tasks. Add routing,
parallelism, review loops, or multi-agent delegation only when the benefit is
measurable. Every handoff has a clear task, constraints, expected artifact,
acceptance criteria, and escalation path.

Every autonomous loop needs a maximum duration, iteration or tool-call budget,
cancellation path, and defined failure behavior. Require explicit human
approval before actions that are irreversible, externally visible, privileged,
financially consequential, privacy-sensitive, security-sensitive, or materially
change product or architecture scope. Agents must not approve their own work
or convert a proposal into an approved decision; obtain approval again when
scope or acceptance criteria materially change.

## Observability, testing, and security

Make runs reconstructable without relying on hidden model reasoning. Record
appropriate run, agent, model, configuration, tool-call, handoff, error,
latency, usage, cost, outcome, and human-intervention information while
minimizing sensitive content and applying access and retention controls.

Use deterministic tests for tools, schemas, permissions, and state transitions;
representative scenarios; adversarial tests for unsafe or malformed inputs;
human review for consequential or ambiguous behavior; and monitoring or
sampled evaluation for drift. Track success, authorization compliance,
factuality, robustness, latency, and cost, preserving regression cases.

Treat model output, retrieved content, memory, tool results, and messages from
other agents as untrusted. Enforce least privilege outside the model with
identity-bound credentials, scoped permissions, allowlisted tools, validated
arguments, timeouts, rate limits, and independent policy checks. Never expose
credentials or unnecessary sensitive data in prompts, repositories, browser
storage, logs, memory, or fixtures.

## Cost, limits, and decisions

Set budgets for model calls, tokens, tool calls, runtime, concurrency, and
external services. Measure actual usage and stop safely or escalate when a
budget is exceeded. Before adopting an agentic pattern, record why a simpler
approach is insufficient, authorized roles and tools, human checkpoints,
safety and privacy assumptions, evaluation, observability, cost limits,
rollback, escalation, and ownership. Revisit the decision when model, tools,
data, autonomy, or impact changes.

## Sources

- [Building Effective Agents](https://www.anthropic.com/engineering/building-effective-agents)
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
- [NIST Generative AI Profile](https://doi.org/10.6028/NIST.AI.600-1)
- [OWASP Agentic AI Threats and Mitigations](https://genai.owasp.org/resource/agentic-ai-threats-and-mitigations/)
- [OpenAI Agents SDK](https://openai.github.io/openai-agents-python/)
- [Google Cloud agent evaluation](https://docs.cloud.google.com/gemini-enterprise-agent-platform/optimize/evaluation/agent-evaluation)
- [OpenTelemetry GenAI semantic conventions](https://github.com/open-telemetry/semantic-conventions-genai)
