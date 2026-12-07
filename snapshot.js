"use strict";

var crypto = require("crypto");

function stableJson(value) {
  return JSON.stringify(value);
}

function datePartition(record) {
  var date = record.actualDate || record.plannedDate;
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return "date=unknown";
  }
  return "year=" + date.slice(0, 4) + "/month=" + date.slice(5, 7) + "/day=" + date.slice(8, 10);
}

function buildManifest(snapshotId, records, parts) {
  var rowCount = records.length;
  var bytes = parts.reduce(function (sum, part) { return sum + part.byteLength; }, 0);
  return {
    manifestVersion: 1,
    schemaVersion: 1,
    schema: {
      name: "WorkoutRecord",
      version: 1,
      fields: ["id", "kind", "title", "plannedDate", "actualDate",
        "plannedActivityId", "plannedActivityTitle", "provenance", "attributes"]
    },
    snapshotId: snapshotId,
    rowCount: rowCount,
    parts: parts,
    integrity: {
      algorithm: "sha256",
      byteLength: bytes,
      rowCount: rowCount,
      manifestDigest: null
    }
  };
}

function digestManifest(manifest) {
  var unsigned = JSON.parse(JSON.stringify(manifest));
  unsigned.integrity.manifestDigest = null;
  return crypto.createHash("sha256").update(stableJson(unsigned)).digest("hex");
}

async function writeSnapshot(options) {
  var records = options.records || [];
  var snapshotId = options.snapshotId || new Date().toISOString().replace(/[-:.TZ]/g, "") + "-" +
    crypto.randomBytes(4).toString("hex");
  var partitions = {};
  records.forEach(function (record) {
    var partition = datePartition(record);
    (partitions[partition] || (partitions[partition] = [])).push(record);
  });
  var parts = [];
  for (var partition in partitions) {
    if (!Object.prototype.hasOwnProperty.call(partitions, partition)) { continue; }
    var objectPath = "snapshots/" + snapshotId + "/" + partition + "/part-000.parquet";
    var bytes = await options.encode(partitions[partition]);
    var buffer = Buffer.isBuffer(bytes) ? bytes : Buffer.from(bytes);
    await options.put(objectPath, buffer, { immutable: true });
    parts.push({
      path: objectPath,
      rowCount: partitions[partition].length,
      byteLength: buffer.length,
      sha256: crypto.createHash("sha256").update(buffer).digest("hex")
    });
  }
  parts.sort(function (a, b) { return a.path.localeCompare(b.path); });
  var manifest = buildManifest(snapshotId, records, parts);
  manifest.integrity.manifestDigest = digestManifest(manifest);
  var manifestPath = "manifests/" + snapshotId + ".json";
  await options.put(manifestPath, Buffer.from(JSON.stringify(manifest, null, 2)), { immutable: true });
  return { snapshotId: snapshotId, manifestPath: manifestPath, manifest: manifest };
}

function validateManifest(manifest) {
  if (!manifest || manifest.manifestVersion !== 1 || manifest.schemaVersion !== 1 ||
      !manifest.schema || manifest.schema.name !== "WorkoutRecord" ||
      typeof manifest.snapshotId !== "string" || !Array.isArray(manifest.parts) ||
      !manifest.integrity || manifest.integrity.algorithm !== "sha256") {
    throw new Error("Malformed WorkoutRecord manifest.");
  }
  if (manifest.rowCount !== manifest.parts.reduce(function (sum, part) {
    return sum + (Number(part.rowCount) || 0);
  }, 0)) {
    throw new Error("Manifest row count does not match its parts.");
  }
  if (manifest.integrity.manifestDigest !== digestManifest(manifest)) {
    throw new Error("Manifest integrity digest does not match.");
  }
}

async function readSnapshot(options) {
  var current = await options.get("manifests/current.json");
  var pointer = JSON.parse(current.toString("utf8"));
  if (!pointer || typeof pointer.manifestPath !== "string") {
    throw new Error("Malformed manifests/current.json.");
  }
  var manifest = JSON.parse((await options.get(pointer.manifestPath)).toString("utf8"));
  validateManifest(manifest);
  var records = [];
  for (var i = 0; i < manifest.parts.length; i += 1) {
    var bytes = await options.get(manifest.parts[i].path);
    var actualDigest = crypto.createHash("sha256").update(bytes).digest("hex");
    if (actualDigest !== manifest.parts[i].sha256) {
      throw new Error("Snapshot integrity check failed for " + manifest.parts[i].path + ".");
    }
    records = records.concat(await options.decode(bytes));
  }
  if (records.length !== manifest.rowCount) {
    throw new Error("Snapshot row count does not match its manifest.");
  }
  return { manifest: manifest, records: records };
}

module.exports = {
  datePartition: datePartition,
  digestManifest: digestManifest,
  validateManifest: validateManifest,
  writeSnapshot: writeSnapshot,
  readSnapshot: readSnapshot
};
