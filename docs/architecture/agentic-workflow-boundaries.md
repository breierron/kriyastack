![KARMA कर्म — Karma, lemma karman. Dictionary gloss: action, work, deed, function, duty, practice. A light Wiki and document header using the Karma role icon; project metaphor: ascending steps for approved implementation.](../../assets/headers/karma-wiki-light.svg)

# Agentic Workflow Boundaries


Build the smallest, most understandable system that reliably solves the task.
Use ordinary code or a predefined workflow when predictable; introduce agent
autonomy only when dynamic reasoning or tool selection provides demonstrated
benefit that justifies additional cost, latency, complexity, and risk.

> **Role:** Karma — implementation
> **Authenticated account:** @breierron
> **Date:** 2026-12-09
> **Contribution:** Migrated the durable agentic-stack principles from Wiki page 13 into this repository document.
> **Public rationale:** Establish explicit workflow, authority, oversight, observability, testing, security, and cost boundaries without creating runtime behavior.
> **Craft and learning note:** Grouped principles by decision boundary and retained unresolved thresholds as uncertainty so the document guides bounded work without becoming an unapproved system design.
> **Sources:** Wiki source `13-Kriya-Stack-Engineering-Principles-Agentic-Stacks` ([Issue #161](https://github.com/breierron/kriyastack/issues/161)), [Issue #106](https://github.com/breierron/kriyastack/issues/106), [Issue #77](https://github.com/breierron/kriyastack/issues/77), [role-attribution guidance](../role-attribution.md)
> **Status:** Current repository guidance
> **Uncertainty and limits:** Exact thresholds, retention periods, budgets, and evaluation pass rates remain future Kriya Stack decisions; implementation and infrastructure are out of scope.
> **Authority:** Karma implemented Mānava-approved scope; these principles do not create agents, approve work, or replace Mānava's human authority.
> **Scope:** Agentic engineering stack principles and workflow boundaries
> **Recorded:** 2026-12-09
> **Related Issues:** [#106](https://github.com/breierron/kriyastack/issues/106), [#77](https://github.com/breierron/kriyastack/issues/77)
> **Boundary:** This document defines principles only; it does not create agents, automation, credentials, runtime behavior, infrastructure, or security remediation.
> **Initial Security Review:** [Initial Security Review record](https://github.com/breierron/kriyastack/wiki/51-Kriya-Stack-Security-Review-Initial-2026-12-07)
> - Browser `localStorage` contains unencrypted personal workout and Strava-derived data — **unaffected**.
> - GCP snapshot integrity metadata is not independently authenticated — **unaffected**.
> - ADC permissions depend on the runtime environment and are not independently constrained by application code — **unaffected**.
> **Owner:** Vidya
> **Reviewers:** Dharma / Mānava
> **Review cadence:** When related guidance changes, and at other defined review points
> **Authority:** Mānava retains final product, architecture, publication, approval, and merge authority

## Roles and authority

Every agent needs a bounded purpose, inputs, tools, data access, outputs,
limits, prohibited actions, stopping conditions, and escalation path.
Coordination, implementation, review, and approval remain separate concerns.
Delegation, assignment, passing tests, or another agent's review is not
approval. Sutra coordinates, Dharma reviews, Karma implements approved work,
Vidya researches, and Mānava retains final product, architecture, publication,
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

Evaluate the whole workflow against the Issue's acceptance criteria. Check
the resulting artifacts and state rather than relying on the agent's summary,
and include cases where a tool fails or a request exceeds the approved scope.
Check whether the workflow saves human effort or merely shifts verification
work to the reviewer. Passing an evaluation provides evidence, not approval.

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

> **Revision (2026-12-11, additive):** Karma (`@breierron`) retained the
> workflow evaluation guidance from Wiki source
> `12-Kriya-Stack-Engineering-Principles-Workflow-Quality`, as recorded in the
> [#161 disposition record](https://github.com/breierron/kriyastack/issues/161#issuecomment-7637330896).
