"use strict";

var records = require("./workout-record");

function backup(state) {
  return JSON.stringify({
    backupVersion: 1,
    createdAt: new Date().toISOString(),
    state: state
  }, null, 2);
}

function validate(state) {
  if (!state || !Array.isArray(state.planned) || !Array.isArray(state.completed)) {
    throw new Error("Local Storage backup must contain planned and completed arrays.");
  }
  var ids = {};
  records.fromState(state, "local").forEach(function (record) {
    if (ids[record.id]) { throw new Error("Duplicate local record ID: " + record.id); }
    ids[record.id] = true;
  });
  return true;
}

function preview(state, remoteRecords) {
  validate(state);
  var local = records.fromState(state, "local");
  var remoteIds = {};
  (remoteRecords || []).forEach(function (record) { remoteIds[record.id] = true; });
  return {
    localCount: local.length,
    duplicateIds: local.filter(function (record) { return remoteIds[record.id]; }).map(function (record) {
      return record.id;
    }),
    records: local
  };
}

async function migrate(state, adapter, options) {
  options = options || {};
  validate(state);
  var existing = await adapter.load();
  var existingRecords = existing.records || records.fromState(existing, "gcp");
  var plan = preview(state, existingRecords);
  if (plan.duplicateIds.length && options.duplicates !== "skip") {
    if (options.duplicates !== "replace") {
      throw new Error("Duplicate IDs require explicit duplicates: 'skip' or 'replace'.");
    }
  }
  var imported = plan.records.filter(function (record) {
    return options.duplicates === "replace" || plan.duplicateIds.indexOf(record.id) === -1;
  });
  var selected = existingRecords.filter(function (record) {
    return options.duplicates === "replace" ?
      plan.duplicateIds.indexOf(record.id) === -1 : true;
  }).concat(imported);
  var nextState = records.toState(selected);
  await adapter.save(nextState);
  var verified = await adapter.load();
  if ((verified.records || records.fromState(verified, "gcp")).length !== selected.length) {
    throw new Error("Migration read-back verification failed.");
  }
  return { backup: backup(state), imported: imported.length, duplicates: plan.duplicateIds };
}

module.exports = { backup: backup, validate: validate, preview: preview, migrate: migrate };
