---
name: retrospective-decision-record
description: Use when preparing an optional, evidence-based retrospective or decision record for a significant decision, exception, or completed body of work.
---

# Retrospective and decision record

<img src="https://raw.githubusercontent.com/breierron/kriyastack/main/assets/headers/karma-wiki-light.svg" alt="KARMA कर्म — Karma, lemma karman. Dictionary gloss: action, work, deed, function, duty, practice. A light Wiki and document header using the Karma role icon; project metaphor: ascending steps for approved implementation."> **Karma**

**Signed: Karma — implementation guidance for Kriya Stack.**

Use this skill when a significant decision, exception, or completed body of
work would benefit from a concise record. Do not use it for every small change.
This skill is optional guidance, not a mandatory template or an authority
layer.

The repository README, the current Wiki, and role-specific guidance remain
authoritative if this skill differs from them. This skill is distinct from
Issue #49: #49 covers an optional implementation-handoff and pull-request
evidence checklist; this skill helps synthesize a retrospective or
decision record. Reuse or link #49 when a handoff also needs its evidence, but
do not reproduce its checklist here.

## Before writing

1. Read the complete current Wiki and relevant repository guidance.
2. Gather current evidence from the relevant Issue, pull request, reviews,
   commits, and files. Record links or file paths where useful.
3. Check that the records still describe the current project state. A memory,
   Chronicle entry, previous summary, or agent handoff is an advisory lead,
   not proof. Verify it against current Issue, pull-request, repository, and
   Wiki records before relying on it.
4. Separate what was observed from what was decided. Mark recommendations,
   deferred ideas, and proposed follow-up Issues as such.

If evidence conflicts, show the conflict and identify which current record
needs human review. Do not silently resolve the conflict by treating memory,
Chronicle, or an older summary as authoritative.

## Minimum record shape

Use plain language and keep the record proportional to the decision. Include:

- **Context and outcome:** what prompted the work and what outcome was wanted.
- **Evidence:** the current Issues, pull requests, reviews, commits, files, or
  Wiki pages that support the account.
- **Observations:** what happened, including what worked and what did not.
- **Decision or exception:** what was chosen, changed, or intentionally left
  unchanged, and why.
- **Impact and boundaries:** affected scope, tradeoffs, risks, and explicit
  non-goals.
- **Follow-up:** recommendations, deferred ideas, or a proposed bounded Issue
  with acceptance criteria. Say “none” when no follow-up is justified.
- **Review point:** the owner or date for reconsideration when one is useful.

For a retrospective, emphasize learning and evidence. For a decision record,
emphasize the choice, alternatives considered, and the reason for the choice.
Reuse or link existing Wiki decision-record guidance rather than creating a
competing format.

## Authority and publication boundaries

Produce a draft or advisory record in the location the user requests. A skill
invocation does not authorize implementation, create an Issue, publish a Wiki
page, or change a repository file. Do not automatically create or update
Issues, pull requests, Wiki pages, memory, Chronicle entries, or other
records.

Mānava remains the human owner with final product, architecture, publication, and
merge authority. Recommendations and proposed follow-up Issues require human
review and approval. Do not imply automatic monitoring, background study, or
live triggers.

When an approved write is separately requested, follow the repository Issue
approval gate and the applicable lifecycle guidance. Attribute authored
document sections with the matching light `*-wiki-light.svg` header and bold
name convention; the authenticated GitHub account remains the author and the
role label does not imply an independent identity or authority. The square
avatar PNG is only a rendering fallback. Follow `docs/role-attribution.md` for
the canonical surface guidance.
