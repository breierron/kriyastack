"use strict";

var fs = require("fs");
var os = require("os");
var path = require("path");
var crypto = require("crypto");
var PROJECT_ID = "kriyastack-dev";
var BUCKET_NAME = "kriyastack-dev-workouts";

function createGoogleStorageHelper() {
  var Storage = require("@google-cloud/storage").Storage;
  var parquet = require("parquetjs-lite");
  var storage = new Storage({ projectId: PROJECT_ID });
  var bucket = storage.bucket(BUCKET_NAME);

  return {
    projectId: PROJECT_ID,
    bucketName: BUCKET_NAME,
    async get(path) {
      var result = await bucket.file(path).download();
      return result[0];
    },
    async put(path, bytes, options) {
      if (options && options.immutable) {
        await bucket.file(path).save(bytes, {
          resumable: false,
          preconditionOpts: { ifGenerationMatch: 0 }
        });
      } else {
        await bucket.file(path).save(bytes, { resumable: false });
      }
    },
    async getGeneration(path) {
      try {
        var metadata = await bucket.file(path).getMetadata();
        return String(metadata[0].generation);
      } catch (error) {
        if (error.code === 404) { return null; }
        throw error;
      }
    },
    async putCurrent(path, bytes, generation) {
      await bucket.file(path).save(bytes, {
        resumable: false,
        preconditionOpts: { ifGenerationMatch: generation === null ? 0 : Number(generation) }
      });
    },
    encode: async function (records) {
      var schema = new parquet.ParquetSchema({
        record: { type: "UTF8" }
      });
      var filePath = path.join(os.tmpdir(), "kriyastack-" + crypto.randomBytes(8).toString("hex") + ".parquet");
      try {
        var writer = await parquet.ParquetWriter.openFile(schema, filePath);
        for (var i = 0; i < records.length; i += 1) {
          await writer.appendRow({ record: JSON.stringify(records[i]) });
        }
        await writer.close();
        return fs.promises.readFile(filePath);
      } finally {
        try { await fs.promises.unlink(filePath); } catch (error) { /* best effort cleanup */ }
      }
    },
    decode: async function (bytes) {
      var reader = await parquet.ParquetReader.openBuffer(bytes);
      var cursor = reader.getCursor();
      var records = [];
      var row;
      while ((row = await cursor.next())) { records.push(JSON.parse(row.record)); }
      await reader.close();
      return records;
    }
  };
}

module.exports = {
  PROJECT_ID: PROJECT_ID,
  BUCKET_NAME: BUCKET_NAME,
  createGoogleStorageHelper: createGoogleStorageHelper
};
