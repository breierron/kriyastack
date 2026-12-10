# Issue #141 consumer-contract readiness record

## Purpose

This record defines the reproducible local readiness procedure for the first
consumer-contract snapshot. It validates a reviewed, vendored guidance snapshot
without creating a package, plugin, service, runtime dependency, live fetch, or
automatic synchronization path.

The plan consumes the contract proposal in #56, the fixture and authority
requirements in #81, the immutable-source requirements in #83, and the
experiment disposition in #140.

## Approved contract

- Discovery file: `.kriya-stack/manifest.json`
- Contract version supported by this fixture: `0.1` only
- Normative source reference: full 40-character commit SHA
- Missing manifest: no integration, exit status `0`
- Unknown optional fields: ignored
- Unknown required capability values: invalid contract
- Source paths: unique, non-empty, repository-root-relative POSIX paths with
  no `.` or `..` segments; path order is not semantic
- Optional local guidance: an object with a root-relative `path` and non-empty
  `purpose`; it cannot override shared authority or failure rules

## First-profile allowlist

The snapshot contains exactly:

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

Run from a clean checkout of the exact source revision:

```text
git clone https://github.com/breierron/kriyastack.git kriyastack-readiness
cd kriyastack-readiness
git checkout 7b7b48dbbb86c5a116185dd8a29ca1816235d5b8
node tests\consumer-contract-readiness.test.js
```

The test performs local contract validation for absent, valid, malformed,
missing-field, wrong-type, unsupported-major, unsupported-minor, unknown
optional-field, missing-path, and invalid-local-guidance cases. It discovers
the manifest only at `.kriya-stack/manifest.json`. It also executes controlled
provenance cases for a valid source, unavailable source, and source mismatch
without network access.

Expected output:

```text
Consumer contract readiness tests passed.
```

## Result classifications

`tests/fixtures/consumer-contract/expected-results.json` is the authoritative
case table. The test executes every listed case and compares its observed
classification and exit status with the table. Failure cases must be
actionable and must not fall back to another ref, branch, cache, local
substitution, or partial compliance. No valid contract grants approval,
monitoring, credentials, runtime access, formal review status, or merge
authority.

## Provenance, rollback, and retention

The fixture source reference is
`5db7a0ba5e25aad86d8cebe4d8b4899d8a526ed5`. This is the **source snapshot
revision**, not the revision containing this test and evidence record. The
**implementation/evidence revision** is recorded in the clean-checkout
procedure above after the implementation commit is complete.

Provenance verification is a separate controlled procedure: resolve the
repository and source SHA, verify the allowlisted paths, and compare the
vendored snapshot against recorded file hashes. The consumer does not require
network access; unavailable-source and source-mismatch behavior are exercised
by deterministic local fixtures.

The readiness manifest hash at this source revision is:

```text
SHA-256 18D39E48739E163340AFE280A806090C500BED9C05C846AE6AC512AAD615F7F1
```

Rollback means reverting the consumer snapshot to a previously reviewed commit
SHA and its recorded file hashes. Retention is limited to Git history and
source references retained by the repositories; no indefinite release, tag,
cache, or artifact-retention guarantee is claimed.

## Authority and next gate

This record gates later consumer wiring only. It does not create an empty
repository or sandbox, and it does not authorize runtime integration. The
implementation PR must remain limited to the fixture, expected results, and
this evidence record, followed by Raksha and Dharma review and a Mānava merge
decision.
