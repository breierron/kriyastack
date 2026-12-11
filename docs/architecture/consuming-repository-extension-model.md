![SUTRA सूत्र — thread / connecting line. A light Wiki and document header using the existing square Sutra icon.](../../assets/headers/sutra-wiki-light.svg)

# Consuming Repository Extension Model

> **Role:** Sutra — coordination and discovery
> **Authenticated account:** @breierron
> **Date:** 2026-12-09
> **Contribution:** Defined the recommended first consumption contract, upstream learning loop, and manual dreaming-agent experiment with Dharma and Karma input.
> **Public rationale:** Issue #130 asks how a separate repository can use Kriya Stack guidance without making Kriya Stack responsible for the consuming application.
> **Craft and learning note:** Prefer a small, reproducible contract and a human-reviewed learning loop before introducing packages, plugins, services, or automation.
> **Sources:** [Issue #130](https://github.com/breierron/kriyastack/issues/130), [current stack and sandbox boundary](current-stack-and-sandbox-boundary.md), [knowledge model](knowledge-model.md), [role attribution guidance](../role-attribution.md)
> **Status:** Approved proposal; manual sandbox experiment pending
> **Uncertainty and limits:** The Trivia Game Sandbox repository does not yet exist; this document does not create it or authorize application implementation.
> **Authority:** Mānava retains final product, architecture, approval, publication, and merge authority.

## Recommendation

The smallest useful first model is a **declared, vendored guidance snapshot**:

- copy only the guidance needed for a consumer slice;
- record the Kriya Stack commit SHA and selected paths in a small JSON manifest;
- keep the copied Markdown readable in the consuming repository;
- validate the manifest and required files with a small offline Node.js
  standard-library check; and
- record local adaptations instead of silently changing the source guidance.

This is a reproducible reference and learning contract, not a runtime
dependency. It avoids premature packages, plugins, services, hooks, live
synchronization, or autonomous publication.

## Ownership boundary

Kriya Stack provides:

- engineering principles, workflow, approval, and review guidance;
- agent roles, skills, attribution, and handoff practices;
- provenance and decision-record conventions; and
- reviewed improvements to those reusable materials.

The consuming repository owns:

- application code, domain behavior, UI, data, runtime, integrations, and
  deployment;
- local agent instructions and documented adaptations;
- local Issues, pull requests, tests, and decisions; and
- evidence about its own work.

Consuming guidance does not grant authority over Kriya Stack. The consumer
cannot change Kriya policy, approve its own upstream lesson, or merge changes
into Kriya Stack.

## Reusable surface inventory

| Surface | Consumer use | First-experiment treatment |
| --- | --- | --- |
| `README.md` and `docs/` | Orientation, principles, architecture, and process guidance | Select only the Markdown needed for the consumer slice. |
| `.github/agents/` and `.github/skills/` | Role and workflow instructions | Vendor selected guidance with its source commit and local adaptations. |
| Templates | Issue and pull-request structure | Reuse only when the consumer adopts the corresponding GitHub workflow. |
| Asset manifests and headers | Role presentation and accessible metadata | Include only if the consumer uses Kriya role presentation; do not make assets a runtime dependency. |
| Tests | Checks for guidance, provenance, and local contracts | Copy or recreate only the checks relevant to the selected profile. |
| GitHub workflow records | Issues, pull requests, reviews, approvals, and learning evidence | Remain repository-local; the consumer may link an upstream lesson but cannot alter Kriya history. |

## First consumption contract

The consumer should keep a manifest similar to:

```json
{
  "contractVersion": 1,
  "source": {
    "repository": "breierron/kriyastack",
    "commit": "<immutable-commit-sha>"
  },
  "profile": "sandbox-minimal",
  "paths": [
    ".github/skills/github-issue-lifecycle",
    "docs/role-attribution.md"
  ],
  "adaptations": []
}
```

The exact paths and profile remain to be selected during the experiment. The
manifest must identify the source reference, selected guidance, compatibility
version, and local adaptations. A clean checkout must be able to validate that
required guidance is present, readable, and compatible.

JSON is the first-experiment default because it needs no additional parser
dependency and is easy to validate with Node.js. YAML remains a possible later
choice if the consumer already uses it.

### PR review record in a consumer

When adopting the PR review workflow, use
[`verify-pr-review.mjs`](../../.kriya/verify-pr-review.mjs) and the
[PR lifecycle instructions](../../.github/skills/github-pull-request-lifecycle/SKILL.md#verify-before-reporting-review-complete)
from the same pinned Kriya commit. Run with Node.js and authenticated GitHub
CLI, passing the **consumer's** `OWNER/REPO`, PR number, required reviewer
role and scope, and that reviewer's regular comment URL on the consumer PR.
The script can be run directly from the pinned Kriya checkout; it does not
read the consumer checkout or change GitHub records. The verifier currently
recognizes Kriya's shared `@breierron` account, not a separate consumer account.

## Practical options

| Option | Benefits | Costs and limitations |
| --- | --- | --- |
| Vendored snapshot with a JSON manifest | Small, reproducible, offline, readable, and easy to review at an immutable commit | Updates are deliberate repository changes; local adaptations can drift until refreshed. |
| Shared package or repository template | Easier initial distribution and more consistent scaffolding | Adds release, compatibility, dependency, and ownership burden; it can hide which guidance a consumer actually uses. |

The vendored snapshot is the recommended first step because it tests the
ownership boundary and learning loop without committing Kriya Stack to package
distribution or a new platform.

## Extensibility without a plugin platform

The first extension mechanism is additive:

- named guidance profiles;
- optional manifest fields;
- explicit adaptation records;
- Markdown reflection templates; and
- contract-version changes for incompatible revisions.

Executable plugins, hooks, runtime APIs, hosted services, and automatic
cross-repository synchronization are deferred. They would add lifecycle,
security, compatibility, and ownership costs before the smallest contract is
understood.

## Upstream learning loop

The relationship is intentionally two-way:

```mermaid
flowchart LR
  A[Consume selected guidance] --> B[Complete application work]
  B --> C[Reflect on evidence]
  C --> D[Propose a lesson]
  D --> E[Review in Kriya Stack]
  E --> F[Adopt only if approved]
```

The consumer may propose a lesson through a linked Kriya Stack Issue. It should
include the source repository, Issue, pull request, commit, evidence, impact,
uncertainty, privacy exclusions, and a classification of application-specific
or potentially generalizable.

The proposal remains advisory until accepted through Kriya's normal Issue and
pull-request workflow. Only an approved and merged change becomes Kriya Stack
guidance. Rejected or deferred lessons remain evidence, not policy.

## Manual dreaming-agent experiment

Before building a background agent, use one completed, narrow Trivia Game
Sandbox slice:

1. Select the minimum guidance profile.
2. Copy the selected Markdown and record its commit SHA in the manifest.
3. Run a small offline validator for valid input, malformed input, missing
   guidance, and unsupported contract versions.
4. Give a dreaming agent a bounded, sanitized evidence bundle containing the
   relevant Issues, pull requests, tests, decisions, and local documentation.
5. Store one private Markdown reflection.
6. Have a human classify observations as local or generalizable and decide
   whether at most one upstream lesson is warranted.

The agent may draft a reflection or proposed Issue. It may not modify Kriya
Stack guidance, publish a Wiki record, open an implementation pull request, or
make an authority decision.

The experiment succeeds if a human can distinguish evidence from interpretation,
application-specific practice from reusable guidance, and the next action
without reconstructing the entire slice.

## Open decisions and deferred work

- Select the first guidance profile and exact paths.
- Confirm JSON as the manifest format.
- Define the minimum validator cases and compatibility policy.
- Define the private reflection location and evidence redaction rules.
- Decide which role triages upstream lesson proposals.
- Defer package distribution, plugin hosting, services, synchronization,
  scheduling, autonomous publication, credentials, infrastructure, and
  production application work.

## Change impact

- **Documentation:** changed; this document records the approved proposal.
- **Tests:** not applicable to the discovery document; validator tests belong
  to a separately approved sandbox experiment.
- **Provenance:** updated through Issue #130 and this dated architecture record.
- **Security:** unaffected. No browser storage, GCP snapshot, ADC, credential,
  IAM, runtime, or infrastructure behavior changes.
