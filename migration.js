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
  var backupText = backup(state);
  try {
    var existing;
    try {
      existing = await adapter.load();
    } catch (error) {
      if (error.code === 404 || /current\.json|missing object/i.test(error.message || "")) {
        existing = { records: [] };
      } else {
        throw error;
      }
    }
    var existingRecords = existing.records || records.fromState(existing, "gcp");
    var plan = preview(state, existingRecords);
    if (plan.duplicateIds.length && options.duplicates !== "skip" &&
        options.duplicates !== "replace") {
      throw new Error("Duplicate IDs require explicit duplicates: 'skip' or 'replace'.");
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
    var verifiedRecords = verified.records || records.fromState(verified, "gcp");
    if (verifiedRecords.length !== selected.length ||
        JSON.stringify(verifiedRecords.map(function (record) {
          return JSON.stringify(record);
        }).sort()) !== JSON.stringify(selected.map(function (record) {
          return JSON.stringify(record);
        }).sort())) {
      throw new Error("Migration read-back verification failed.");
    }
    return { backup: backupText, imported: imported.length, duplicates: plan.duplicateIds };
  } catch (error) {
    error.backup = backupText;
    throw error;
  }
}

module.exports = { backup: backup, validate: validate, preview: preview, migrate: migrate };
