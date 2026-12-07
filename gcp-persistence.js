"use strict";

var records = require("./workout-record");
var snapshot = require("./snapshot");

function createGcpPersistence(options) {
  var store = options.store;
  if (!store) { throw new Error("GCP persistence requires the local ADC helper store."); }

  async function save(state) {
    var currentGeneration = await store.getGeneration("manifests/current.json");
    var result = await snapshot.writeSnapshot({
      records: records.fromState(state, "gcp"),
      encode: store.encode,
      put: store.put
    });
    var pointer = Buffer.from(JSON.stringify({
      manifestPath: result.manifestPath,
      snapshotId: result.snapshotId,
      schemaVersion: result.manifest.schemaVersion
    }, null, 2));
    try {
      await store.putCurrent("manifests/current.json", pointer, currentGeneration);
    } catch (error) {
      var isConflict = error.code === 409 || error.code === 412 ||
        error.code === "GENERATION_CONFLICT" || /precondition|generation/i.test(error.message || "");
      var failure = new Error(isConflict ?
        "Cloud snapshot was published, but current.json generation conflict prevented activation." :
        "Cloud snapshot was published, but current.json could not be activated: " + error.message);
      failure.code = error.code;
      failure.cause = error;
      throw failure;
    }
    try {
      var readBack = await load();
      if (readBack.manifest.snapshotId !== result.snapshotId ||
          readBack.records.length !== result.manifest.rowCount) {
        throw new Error("Read-back did not select the newly activated snapshot.");
      }
      var actual = readBack.records.map(function (record) {
        return JSON.stringify(record);
      }).sort();
      var published = records.fromState(state, "gcp").map(function (record) {
        return JSON.stringify(record);
      }).sort();
      if (JSON.stringify(actual) !== JSON.stringify(published)) {
        throw new Error("Read-back records did not match the published snapshot.");
      }
    } catch (error) {
      throw new Error("Cloud write read-back verification failed: " + error.message);
    }
    return state;
  }

  async function load() {
    var result = await snapshot.readSnapshot({
      get: store.get,
      decode: store.decode
    });
    var state = records.toState(result.records);
    Object.defineProperty(state, "records", { value: result.records, enumerable: false });
    Object.defineProperty(state, "manifest", { value: result.manifest, enumerable: false });
    return state;
  }

  return { load: load, save: save };
}

module.exports = { create: createGcpPersistence };
