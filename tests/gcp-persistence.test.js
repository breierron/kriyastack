"use strict";

var assert = require("assert");
var snapshot = require("../snapshot");
var records = require("../workout-record");
var gcp = require("../gcp-persistence");
var migration = require("../migration");
var serviceSource = require("fs").readFileSync(require.resolve("../workout-service.js"), "utf8");

function fakeStore() {
  var objects = {};
  var generation = null;
  return {
    objects: objects,
    encode: async function (rows) { return Buffer.from(JSON.stringify(rows)); },
    decode: async function (bytes) { return JSON.parse(bytes.toString("utf8")); },
    get: async function (path) {
      if (!objects[path]) { throw new Error("missing object " + path); }
      return objects[path];
    },
    put: async function (path, bytes) {
      if (objects[path]) { throw new Error("immutable object already exists"); }
      objects[path] = bytes;
    },
    getGeneration: async function () { return generation; },
    putCurrent: async function (path, bytes, expected) {
      if (expected !== generation) {
        var error = new Error("generation conflict");
        error.code = 409;
        throw error;
      }
      objects[path] = bytes;
      generation = String((generation ? Number(generation) : 0) + 1);
    }
  };
}

(async function () {
  var store = fakeStore();
  var adapter = gcp.create({ store: store });
  var state = {
    planned: [{ id: "p1", title: "Plan", plannedDate: "2026-12-01" }],
    completed: [{ id: "a1", title: "Run", actualWorkoutDate: "2026-12-02",
      stravaActivityId: "strava-1", distance: "5" }]
  };
  await adapter.save(state);
  var loaded = await adapter.load();
  assert.strictEqual(loaded.planned[0].plannedDate, "2026-12-01");
  assert.strictEqual(loaded.completed[0].stravaActivityId, "strava-1");
  assert.ok(Object.keys(store.objects).some(function (path) {
    return /snapshots\/.*year=2026\/month=12\/day=01/.test(path);
  }));
  var manifest = loaded.manifest;
  snapshot.validateManifest(manifest);

  var originalGeneration = store.getGeneration;
  store.getGeneration = async function () { return "stale"; };
  try {
    await adapter.save(state);
    throw new Error("expected generation conflict");
  } catch (error) {
    assert.ok(/generation conflict|current\.json/.test(error.message));
  }
  store.getGeneration = originalGeneration;

  var preview = migration.preview(state, loaded.records);
  assert.deepStrictEqual(preview.duplicateIds.sort(), ["a1", "p1"]);
  await assert.rejects(function () { return migration.migrate(state, adapter); },
    /explicit duplicates/);
  var backup = migration.backup(state);
  assert.ok(backup.indexOf("backupVersion") !== -1);
  assert.ok(backup.indexOf("private_key") === -1);
  var fresh = fakeStore();
  var freshAdapter = gcp.create({ store: fresh });
  var migrated = await migration.migrate(state, freshAdapter, { duplicates: "skip" });
  assert.strictEqual(migrated.imported, 2, "Initial migration imports when current.json is absent");
  await assert.rejects(function () {
    return migration.migrate(state, {
      load: async function () { return { records: [] }; },
      save: async function () { throw new Error("permission denied"); }
    }, { duplicates: "skip" });
  }, function (error) {
    return error.backup && error.message === "permission denied";
  });
  assert.ok(serviceSource.indexOf('mode !== "local" && mode !== "gcp"') !== -1);
  console.log("GCP persistence, manifest, migration, and mode-boundary tests passed.");
}()).catch(function (error) {
  console.error("GCP persistence tests failed: " + error.stack);
  process.exitCode = 1;
});
