import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const fixtureRoot = path.join(root, "fixtures", "ceremony-trail");
const validator = path.join(root, "validate-ceremony-trail.mjs");
const cases = [
  ["valid-standup.json", 0, "VALID"],
  ["malformed.json", 1, "JSON"],
  ["missing-required-field.json", 1, "ceremony.scope.issues"],
  ["unsupported-version.json", 1, "unsupported contract version"],
  ["missing-carryover-reference.json", 1, "carryover priorRunId"],
  ["invalid-enum.json", 1, "invalid participant status"],
  ["contradictory-evidence.json", 1, "conflicting known values"],
  ["corrected-disposition.json", 0, "VALID"],
  ["privacy-redacted.json", 0, "VALID"],
  ["missing-material-evidence.json", 1, "participant evidence is required"],
  ["missing-unknowns.json", 1, "unknowns is required"],
  ["invalid-private-reference.json", 1, "bundle-relative"],
  ["incomplete-redaction.json", 1, "privacy redactions are required"],
  ["non-iso-timestamp.json", 1, "ISO timestamp"],
  ["corrected-contradiction.json", 0, "VALID"],
  ["unrelated-correction.json", 1, "correction source pair is not declared"]
];

for (const [fixture, expectedStatus, expectedText] of cases) {
  const result = spawnSync(process.execPath, [validator, path.join(fixtureRoot, fixture)],
    { encoding: "utf8" });
  const output = `${result.stdout}${result.stderr}`;
  if (result.status !== expectedStatus || !output.includes(expectedText)) {
    console.error(`FAIL: ${fixture}`);
    console.error(`Expected status ${expectedStatus} and text "${expectedText}"`);
    console.error(output);
    process.exit(1);
  }
  console.log(`PASS: ${fixture}`);
}

console.log(`All ${cases.length} ceremony-trail fixtures passed.`);
