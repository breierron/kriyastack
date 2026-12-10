---
name: diagram-authoring
description: Use when turning an approved Mānava design into a clear, maintainable process-flow or architecture diagram without inventing undocumented behavior.
---

# Diagram authoring

Use this skill to turn an approved design, workflow, or architecture decision
into a diagram that downstream users can understand and maintain. Prefer
Mermaid in Markdown when the target supports it; use another format only when
the destination requires it or Mermaid cannot express the needed relationship.

This skill provides reusable visual guidance so each project does not spend
credits rediscovering diagram structure, styling, and notation. It does not
replace the repository README, Wiki, architecture documents, Issues, or
role-specific guidance. This skill does not create a separate authority layer.

## Agent attribution

The canonical role-attribution and formal-review limitations are in
[`docs/role-attribution.md`](../../../docs/role-attribution.md). When an agent
authors a diagram or its explanatory text, use the responsible role's approved
label and avatar metadata from
[`assets/avatars/manifest.json`](../../../assets/avatars/manifest.json) when
the surrounding document calls for attribution. The authenticated GitHub
account remains the author; a role label is not a separate identity, approval,
or review event.

## Before authoring

1. Read the complete approved design and the relevant repository, Wiki, Issue,
   or architecture-document guidance.
2. Identify the diagram's audience, purpose, scope, and destination. State
   whether it describes a process, a static structure, a runtime interaction,
   or a decision/dependency sequence.
3. Use only relationships supported by the source design. Mark unresolved
   assumptions as open questions instead of silently filling gaps.
4. Choose the smallest diagram that answers the intended question. Split a
   crowded diagram into focused views rather than shrinking labels until they
   are unreadable.

## Visual system

Use this default theme unless the destination already defines an accessible
project theme:

- Background: `#ffffff`
- Primary text and borders: `#1f2328`
- Neutral nodes: `#f6f8fa`
- Human decision or approval: `#fff8c5`
- Process or service: `#ddf4ff`
- Data store or durable record: `#dafbe1`
- External system or boundary: `#fbefff`
- Warning, unresolved assumption, or blocked path: `#ffebe9`
- Accent line: `#0969da`

Keep the palette meaningful and restrained. Use shape, labels, and line style
as well as color so the diagram remains understandable in grayscale and for
readers with color-vision differences. Use short labels, consistent
capitalization, and explicit line labels for decisions, approvals, inputs, and
outputs.

## Reusable Mermaid patterns

### Process flow

Use a flowchart for a sequence of responsibilities, gates, or outcomes:

```mermaid
flowchart TD
  I([Input or request]) --> D{Decision or approval}
  D -->|approved| P[Process step]
  D -->|needs clarification| Q[Open question]
  P --> O([Outcome or handoff])

  classDef input fill:#f6f8fa,stroke:#1f2328,color:#1f2328
  classDef decision fill:#fff8c5,stroke:#9a6700,color:#1f2328
  classDef process fill:#ddf4ff,stroke:#0969da,color:#1f2328
  classDef question fill:#ffebe9,stroke:#cf222e,color:#1f2328
  classDef outcome fill:#dafbe1,stroke:#1a7f37,color:#1f2328
  class I input
  class D decision
  class P process
  class Q question
  class O outcome
```

Use solid arrows for the normal path and dotted or explicitly labeled edges
for historical context. Reserve dashed arrows for optional paths explicitly
documented in the approved design. List unsupported relationships as open
questions rather than drawing them.
Do not use arrows to imply execution, ownership, or data movement unless the
source design establishes that meaning.

### Architecture context

Use a flowchart with subgraphs for system boundaries and a small number of
named components:

```mermaid
flowchart LR
  U[User or operator] --> A
  subgraph S[System boundary]
    A[Application or agent] --> R[(Durable record)]
    A --> E[External capability]
  end
  E --> X[External system]

  classDef actor fill:#fff8c5,stroke:#9a6700,color:#1f2328
  classDef service fill:#ddf4ff,stroke:#0969da,color:#1f2328
  classDef record fill:#dafbe1,stroke:#1a7f37,color:#1f2328
  classDef external fill:#fbefff,stroke:#8250df,color:#1f2328
  class U actor
  class A service
  class R record
  class E,X external
```

Show boundaries explicitly. Distinguish a component, an external dependency,
and a durable record; do not present a proposed component as an implemented
one. Add a short legend when line styles or labels have non-obvious meaning.

### Runtime interaction

Use a sequence diagram only when order and participant interaction matter:

```mermaid
sequenceDiagram
  actor Human
  participant Coordinator
  participant Record as GitHub record
  Human->>Coordinator: Provide approved design
  Coordinator->>Record: Record implementation evidence
  Record-->>Human: Reviewable result
```

Keep participants limited to the interaction being explained. A sequence
diagram is not a substitute for an architecture inventory or a process policy.

## Output requirements

Return or publish:

- the diagram source in a maintainable text format;
- a title and one-sentence purpose statement;
- scope and source references, including the relevant Issue or document;
- a concise legend when styling or edge types need explanation; and
- an explicit list of open questions, assumptions, and intentionally omitted
  detail.

For diagrams embedded in a document, place the source near the rendered
diagram when the destination supports collapsible or code sections. Keep
diagram labels readable without requiring hover text. Use stable node IDs so
future edits produce understandable diffs.

## Authority and safety boundaries

A skill invocation does not authorize architecture, product, publication, Issue,
pull-request, repository, Wiki, credential, deployment, or destructive
changes. Do not create or update a consequential record unless that write is
separately requested and the applicable approval gate is satisfied.

Mānava's approved design is the source for intended behavior. If the design
is incomplete or conflicting, preserve the uncertainty in the diagram and
request clarification rather than deciding architecture by drawing it.
Diagrams are communication and evidence artifacts, not proof that an
implementation exists.

## Stopping condition

Stop when the diagram answers its stated question, its source and scope are
visible, unsupported assumptions are called out, and the result is readable in
the target destination. Do not expand a diagram into an unrequested redesign,
implementation plan, status report, or second system of record.
