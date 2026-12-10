# Issue #141 consumer-contract readiness record

## Purpose

This record defines the reproducible local readiness procedure for the first
consumer-contract snapshot. It validates local discovery and contract shape
without creating a package, plugin, service, runtime dependency, live fetch, or
automatic synchronization path.

The plan consumes the contract proposal in #56, the fixture and authority
requirements in #81, the immutable-source requirements in #83, and the
experiment disposition in #140.

## Approved contract

- Discovery file: `.kriya-stack/manifest.json`
- Contract version supported by this fixture: `0.1` only
- Recorded source reference: full 40-character commit SHA-shaped metadata
- Missing manifest: no integration, exit status `0`
- Unknown optional fields: ignored
- Unknown required capability values: invalid contract
- Source paths: unique, non-empty, repository-root-relative POSIX paths with
  no `.` or `..` segments; path order is not semantic
- Optional local guidance: an object with a root-relative `path` and non-empty
  `purpose`; it cannot override shared authority or failure rules

## First-profile allowlist

The first profile allowlist contains exactly:

```text
.github/agents/dharma.agent.md
.github/agents/karma.agent.md
.github/agents/sutra.agent.md
.github/agents/vidya.agent.md
.github/skills/github-issue-lifecycle/SKILL.md
.github/skills/github-pull-request-lifecycle/SKILL.md
assets/avatars/manifest.json
docs/role-attribution.md
```

The retrospective, diagram-authoring, flow-review, security-review, and other
skills are outside this first profile.

## Validation procedure

Run from a clean checkout of the implementation revision recorded in this
document:

```text
git clone https://github.com/breierron/kriyastack.git kriyastack-readiness
cd kriyastack-readiness
git checkout 3b0094d18c74184961621a413e81abe7394cc31e
node tests\consumer-contract-readiness.test.js
```

The test performs local contract validation for absent, valid, malformed,
missing-field, wrong-type, unsupported-major, unsupported-minor, unknown
optional-field, missing-path, unexpected-path, and invalid-local-guidance
cases. It discovers the manifest only at `.kriya-stack/manifest.json` and
requires the exact first-profile allowlist.

Expected output:

```text
Consumer contract readiness tests passed.
```

Observed clean-run evidence at revision
`3b0094d18c74184961621a413e81abe7394cc31e`:

- Runtime: Node `v24.24.0`
- Command exit status: `0`
- `tests/fixtures/consumer-contract/manifest.json` SHA-256:
  `18D39E48739E163340AFE280A806090C500BED9C05C846AE6AC512AAD615F7F1`
- `tests/fixtures/consumer-contract/expected-results.json` SHA-256:
  `3FF276D57E9B8433CEB3B1AD031988F6BE5F7FDE1369006CB96588FCED9E270E`

## Result classifications

`tests/fixtures/consumer-contract/expected-results.json` is the authoritative
case table. The test executes every listed case and compares its observed
classification and exit status with the table. Failure cases must be
actionable and must not fall back to another ref, branch, cache, local
substitution, or partial compliance. No valid contract grants approval,
monitoring, credentials, runtime access, formal review status, or merge
authority.

## Deferred provenance work

The manifest records a repository and full commit SHA as metadata, but this
fixture does not independently resolve that source revision, compare remote
contents, calculate per-file provenance hashes, or provide rollback/retention
guarantees. Those are separate evidence questions and are intentionally
deferred until a later approved Issue demonstrates that the consumer experiment
needs them.

## Authority and next gate

This record gates later consumer wiring only. It does not create an empty
repository or sandbox, and it does not authorize runtime integration. The
implementation PR remains limited to the fixture, expected results, this
evidence record, and its migration-test allowlist entry, followed by Raksha
and Dharma review and a Mānava merge decision.
