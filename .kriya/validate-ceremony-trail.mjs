import fs from "node:fs";

const filePath = process.argv[2];

function fail(message) {
  console.error(`INVALID: ${message}`);
  process.exitCode = 1;
}

function isObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function isTimestamp(value) {
  return typeof value === "string" &&
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?(?:Z|[+-]\d{2}:\d{2})$/.test(value) &&
    !Number.isNaN(Date.parse(value));
}

function isSha256(value) {
  return typeof value === "string" && /^[0-9a-f]{64}$/i.test(value);
}

function requireValue(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

if (!filePath) {
  fail("usage: node .kriya\\validate-ceremony-trail.mjs <fixture>");
} else {
  try {
    const record = JSON.parse(fs.readFileSync(filePath, "utf8"));
    requireValue(isObject(record), "record must be an object");
    requireValue(record.contractVersion === 1, "unsupported contract version");
    requireValue(record.recordType === "ceremony-trail", "recordType must be ceremony-trail");

    const ceremony = record.ceremony;
    requireValue(isObject(ceremony), "ceremony is required");
    requireValue(ceremony.type === "standup", "ceremony.type must be standup");
    requireValue(typeof ceremony.runId === "string" && ceremony.runId.length > 0, "ceremony.runId is required");
    requireValue(isTimestamp(ceremony.snapshotAt), "ceremony.snapshotAt must be an ISO timestamp");
    requireValue(ceremony.invokedBy === "human", "ceremony.invokedBy must be human");
    requireValue(isObject(ceremony.scope), "ceremony.scope is required");
    requireValue(Array.isArray(ceremony.scope.issues) && ceremony.scope.issues.length > 0,
      "ceremony.scope.issues must be non-empty");
    requireValue(ceremony.scope.issues.every((issue) => Number.isInteger(issue) && issue > 0),
      "ceremony.scope.issues must contain positive integers");

    requireValue(Array.isArray(record.sources) && record.sources.length > 0,
      "sources is required");
    const sourcePairs = new Set();
    for (const source of record.sources) {
      requireValue(isObject(source) && typeof source.runId === "string" &&
        typeof source.reference === "string" && isSha256(source.sha256),
      "source runId, reference, and sha256 are required");
      sourcePairs.add(`${source.runId}:${source.sha256}`);
    }

    requireValue(record.authority?.captureState === "read_only",
      "authority.captureState must be read_only");
    requireValue(["none", "proposed"].includes(record.authority?.proposalState),
      "authority.proposalState is invalid");
    requireValue(["none", "recorded"].includes(record.authority?.decisionState),
      "authority.decisionState is invalid");
    const disposition = record.authority?.humanDisposition;
    requireValue(isObject(disposition), "authority.humanDisposition is required");
    requireValue(["pending", "accepted", "corrected", "deferred", "discarded"]
      .includes(disposition.state), "authority.humanDisposition.state is invalid");
    requireValue(disposition.sourceRunId === ceremony.runId ||
      typeof disposition.sourceRunId === "string", "human disposition sourceRunId is required");
    requireValue(isSha256(disposition.sourceHash), "human disposition sourceHash is required");
    requireValue(sourcePairs.has(`${disposition.sourceRunId}:${disposition.sourceHash}`),
      "human disposition source pair is not declared");
    requireValue(disposition.authority === "breierron", "human disposition authority is invalid");
    requireValue(isTimestamp(disposition.recordedAt),
      "human disposition recordedAt must be an ISO timestamp");

    requireValue(Array.isArray(record.participants), "participants is required");
    const roles = new Set();
    const participantEvidence = [];
    for (const participant of record.participants) {
      requireValue(isObject(participant), "participant must be an object");
      requireValue(typeof participant.role === "string" && participant.role.length > 0,
        "participant.role is required");
      requireValue(!roles.has(participant.role), `duplicate participant role: ${participant.role}`);
      roles.add(participant.role);
      requireValue(["active", "last-known", "blocked", "unknown"].includes(participant.status),
        `invalid participant status for ${participant.role}`);
      if (participant.status !== "unknown") {
        requireValue(Array.isArray(participant.evidence) && participant.evidence.length > 0,
          `participant evidence is required for ${participant.role}`);
      }
      participantEvidence.push(...(participant.evidence ?? []));
      if (participant.blockedAction) {
        const blocked = participant.blockedAction;
        requireValue(isObject(blocked), `blockedAction must be an object for ${participant.role}`);
        requireValue(["blocked_by_manava", "blocked_by_agent", "blocked_by_dependency",
          "blocked_external", "intentionally_deferred"].includes(blocked.type),
          `invalid blocker type for ${participant.role}`);
        requireValue(typeof blocked.item === "string" && blocked.item.length > 0,
          `blockedAction.item is required for ${participant.role}`);
        requireValue(isTimestamp(blocked.since), `blockedAction.since is invalid for ${participant.role}`);
        requireValue(typeof blocked.request === "string", `blockedAction.request is required for ${participant.role}`);
        requireValue(Array.isArray(blocked.evidence) && blocked.evidence.length > 0,
          `blockedAction evidence is required for ${participant.role}`);
        participantEvidence.push(...blocked.evidence);
      }
    }

    requireValue(Array.isArray(record.evidence), "evidence is required");
    const evidenceKeys = new Set();
    for (const evidence of record.evidence) {
      requireValue(isObject(evidence), "evidence entry must be an object");
      requireValue(typeof evidence.evidenceKey === "string" && evidence.evidenceKey.length > 0,
        "evidenceKey is required");
      requireValue(typeof evidence.sourceKind === "string" && evidence.sourceKind.length > 0 &&
        typeof evidence.reference === "string" && evidence.reference.length > 0,
        `evidence reference is incomplete for ${evidence.evidenceKey}`);
      requireValue(isTimestamp(evidence.observedAt),
        `evidence observedAt is invalid for ${evidence.evidenceKey}`);
      requireValue(isSha256(evidence.sha256) ||
        (typeof evidence.immutableId === "string" && evidence.immutableId.length > 0),
      `evidence hash or immutableId is required for ${evidence.evidenceKey}`);
      evidenceKeys.add(evidence.evidenceKey);
      if (evidence.sourceKind === "private-file") {
        requireValue(!/^(?:[A-Za-z]:[\\/]|[\\/])/.test(evidence.reference) &&
          !evidence.reference.includes(".."),
        `private evidence reference must be bundle-relative: ${evidence.evidenceKey}`);
      }
    }
    for (const reference of participantEvidence) {
      requireValue(evidenceKeys.has(reference), `participant evidence has no reference: ${reference}`);
    }

    if (record.carryover) {
      requireValue(isObject(record.carryover), "carryover must be an object");
      requireValue(typeof record.carryover.priorRunId === "string" &&
        typeof record.carryover.sourceReference === "string",
      "carryover priorRunId and sourceReference are required");
      requireValue(isSha256(record.carryover.sourceHash),
        "carryover sourceHash is required");
      requireValue(["continued", "changed", "resolved", "superseded"]
        .includes(record.carryover.status), "carryover status is invalid");
    }

    requireValue(Array.isArray(record.observations), "observations is required");
    requireValue(Array.isArray(record.unknowns), "unknowns is required");
    requireValue(Array.isArray(record.proposals), "proposals is required");
    requireValue(Array.isArray(record.decisions), "decisions is required");
    const observedValues = new Map();
    for (const observation of record.observations) {
      requireValue(typeof observation.evidenceKey === "string" &&
        typeof observation.value === "string", "observation evidenceKey and value are required");
      requireValue(evidenceKeys.has(observation.evidenceKey),
        `observation has no evidence reference: ${observation.evidenceKey}`);
      if (observation.value === "unknown") {
        continue;
      }
      const previous = observedValues.get(observation.evidenceKey);
      if (previous && previous !== observation.value) {
        const correction = (record.corrections ?? []).find(
          (entry) => entry.supersedesEvidenceKey === observation.evidenceKey
        );
        if (correction) {
          requireValue(sourcePairs.has(`${correction.sourceRunId}:${correction.sourceHash}`),
            "correction source pair is not declared");
        }
        requireValue(correction, `conflicting known values for ${observation.evidenceKey} require a linked correction`);
        requireValue(correction.supersededValue === previous ||
          correction.supersededValue === observation.value,
        `correction does not identify a superseded value for ${observation.evidenceKey}`);
        requireValue(correction.effectiveValue === previous ||
          correction.effectiveValue === observation.value,
        `correction does not identify an effective value for ${observation.evidenceKey}`);
      }
      observedValues.set(observation.evidenceKey, observation.value);
    }

    requireValue(isObject(record.privacyReview), "privacyReview is required");
    requireValue(record.privacyReview.sanitized === true,
      "privacyReview.sanitized must be true");
    requireValue(Array.isArray(record.privacyReview.exclusions) &&
      record.privacyReview.exclusions.length > 0,
    "privacyReview.exclusions is required");
    requireValue(isTimestamp(record.privacyReview.reviewedAt) &&
      typeof record.privacyReview.reviewerRole === "string",
    "privacy review provenance is incomplete");
    requireValue(typeof record.privacyReview.retentionUncertainty === "string",
      "privacyReview.retentionUncertainty is required");
    if (record.privacyReview.redacted === true) {
      requireValue(Array.isArray(record.privacyReview.redactions) &&
        record.privacyReview.redactions.length > 0,
      "privacy redactions are required when privacyReview.redacted is true");
    }

    for (const correction of record.corrections ?? []) {
      requireValue(typeof correction.supersedesEvidenceKey === "string" &&
        correction.supersedesEvidenceKey.length > 0,
      "correction.supersedesEvidenceKey is required");
      requireValue(typeof correction.sourceRunId === "string" &&
        correction.sourceRunId.length > 0,
      "correction.sourceRunId is required");
      requireValue(isSha256(correction.sourceHash), "correction.sourceHash is required");
      requireValue(sourcePairs.has(`${correction.sourceRunId}:${correction.sourceHash}`),
        "correction source pair is not declared");
      requireValue(correction.authority === "breierron", "correction.authority is invalid");
      requireValue(isTimestamp(correction.recordedAt),
        "correction.recordedAt must be an ISO timestamp");
      requireValue(typeof correction.supersededValue === "string" &&
        typeof correction.effectiveValue === "string",
      "correction supersededValue and effectiveValue are required");
    }

    console.log(`VALID: ${filePath}`);
  } catch (error) {
    fail(error.message);
  }
}
