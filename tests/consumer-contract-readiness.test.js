var fso = new ActiveXObject("Scripting.FileSystemObject");
var repositoryRoot = fso.GetParentFolderName(fso.GetParentFolderName(WScript.ScriptFullName));
var fixtureRoot = fso.BuildPath(repositoryRoot, "tests\\fixtures\\consumer-contract");
var temporaryRoot;

function read(relativePath) {
  return readFile(fso.BuildPath(repositoryRoot, relativePath));
}

function readFile(path) {
  var file = fso.OpenTextFile(path, 1);
  var text = file.ReadAll();
  file.Close();
  return text;
}

function writeFile(path, text) {
  var file = fso.CreateTextFile(path, true);
  file.Write(text);
  file.Close();
}

function parseJson(text, label) {
  try {
    return new Function("return (" + text + ");")();
  } catch (error) {
    throw new Error(label + " is not valid JSON: " + error.message);
  }
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function hasValue(values, expected) {
  var index;
  for (index = 0; index < values.length; index += 1) {
    if (values[index] === expected) {
      return true;
    }
  }
  return false;
}

function assertArrayEqual(actual, expected, message) {
  var index;
  assert(actual && actual.length === expected.length, message + " length");
  for (index = 0; index < expected.length; index += 1) {
    assert(actual[index] === expected[index],
      message + " at index " + index);
  }
}

function validateLocalManifest(manifestPath) {
  var manifest;
  var path;
  var index;
  var sourcePaths;
  var requiredRoles = ["dharma", "karma", "sutra", "vidya"];
  var requiredLifecycle = [
    "issue-capture",
    "approval-gate",
    "implementation-pr",
    "review-handoff",
    "human-merge-decision"
  ];
  var requiredAttribution = [
    "role-labels",
    "avatar-metadata",
    "authenticated-author-record"
  ];

  if (!fso.FileExists(manifestPath)) {
    return "no integration";
  }

  manifest = parseJson(readFile(manifestPath), "manifest");
  assert(manifest && typeof manifest === "object",
    "manifest must be an object");
  assert(manifest.contractVersion === "0.1",
    "only contract version 0.1 is supported");
  assert(manifest.source && typeof manifest.source === "object",
    "source is required");
  assert(typeof manifest.source.repository === "string" &&
    manifest.source.repository.length > 0,
    "source.repository is required");
  assert(typeof manifest.source.ref === "string" &&
    /^[0-9a-f]{40}$/.test(manifest.source.ref),
    "source.ref must be a full commit SHA");
  sourcePaths = manifest.source.paths;
  assert(sourcePaths instanceof Array && sourcePaths.length > 0,
    "source.paths must be a non-empty array");

  for (index = 0; index < sourcePaths.length; index += 1) {
    path = sourcePaths[index];
    assert(typeof path === "string" && path.length > 0,
      "source.paths must contain non-empty strings");
    assert(path.indexOf("/") !== 0 && path.indexOf("\\") < 0 &&
      path.indexOf(":") < 0 && path.indexOf("..") < 0,
      "source.paths must be repository-root-relative POSIX paths");
    assert(!hasValue(sourcePaths.slice(0, index), path),
      "source.paths must not contain duplicates");
    assert(fso.FileExists(fso.BuildPath(repositoryRoot, path.replace(/\//g, "\\"))),
      "declared source path is missing: " + path);
  }

  assert(manifest.capabilities && typeof manifest.capabilities === "object",
    "capabilities is required");
  assertArrayEqual(manifest.capabilities.roles, requiredRoles,
    "capabilities.roles must use the canonical order");
  assertArrayEqual(manifest.capabilities.lifecycle, requiredLifecycle,
    "capabilities.lifecycle must use the canonical order");
  assertArrayEqual(manifest.capabilities.attribution, requiredAttribution,
    "capabilities.attribution must use the canonical order");

  if (manifest.localGuidance !== undefined) {
    assert(manifest.localGuidance &&
      typeof manifest.localGuidance === "object",
      "localGuidance must be an object");
    assert(typeof manifest.localGuidance.path === "string" &&
      manifest.localGuidance.path.length > 0,
      "localGuidance.path is required when localGuidance is present");
    assert(typeof manifest.localGuidance.purpose === "string" &&
      manifest.localGuidance.purpose.length > 0,
      "localGuidance.purpose is required when localGuidance is present");
  }

  return "ready";
}

function makeCase(name) {
  var path = fso.BuildPath(temporaryRoot, name);
  fso.CreateFolder(path);
  return path;
}

function writeManifest(caseRoot, manifestText) {
  writeFile(fso.BuildPath(caseRoot, "manifest.json"), manifestText);
}

try {
  var expected = parseJson(read("tests\\fixtures\\consumer-contract\\expected-results.json"),
    "expected-results");
  var validText = read("tests\\fixtures\\consumer-contract\\manifest.json");
  var caseRoot;
  var result;
  var index;
  var names = [];

  assert(expected.contractVersion === "0.1",
    "expected results must target contract 0.1");
  assert(expected.cases.length === 11,
    "expected results must cover all readiness cases");
  assert(expected.boundaryAssertions.length === 4,
    "expected results must preserve all authority boundaries");
  for (index = 0; index < expected.cases.length; index += 1) {
    names.push(expected.cases[index].name);
  }
  assert(hasValue(names, "unavailable-source") &&
    hasValue(names, "source-mismatch"),
    "expected results must include provenance failure cases");

  temporaryRoot = fso.BuildPath(fso.GetSpecialFolder(2),
    "kriya-contract-" + fso.GetTempName());
  fso.CreateFolder(temporaryRoot);

  caseRoot = makeCase("absent");
  assert(validateLocalManifest(fso.BuildPath(caseRoot, "manifest.json")) ===
    "no integration", "absent manifest should mean no integration");

  caseRoot = makeCase("valid");
  writeManifest(caseRoot, validText);
  assert(validateLocalManifest(fso.BuildPath(caseRoot, "manifest.json")) ===
    "ready", "valid manifest should be ready");

  caseRoot = makeCase("unknown-optional");
  writeManifest(caseRoot, validText.replace(/\n}\s*$/, ",\n  \"futureOptional\": true\n}\n"));
  assert(validateLocalManifest(fso.BuildPath(caseRoot, "manifest.json")) ===
    "ready", "unknown optional fields should be ignored");

  caseRoot = makeCase("malformed");
  writeManifest(caseRoot, "{");
  try {
    validateLocalManifest(fso.BuildPath(caseRoot, "manifest.json"));
    throw new Error("malformed JSON should fail");
  } catch (error) {
    assert(error.message.indexOf("not valid JSON") >= 0,
      "malformed JSON should report an invalid contract");
  }

  caseRoot = makeCase("missing-required");
  writeManifest(caseRoot, "{\n  \"contractVersion\": \"0.1\",\n  \"capabilities\": {}\n}\n");
  try {
    validateLocalManifest(fso.BuildPath(caseRoot, "manifest.json"));
    throw new Error("missing required field should fail");
  } catch (error) {
    assert(error.message.indexOf("source is required") >= 0,
      "missing required field should be actionable");
  }

  caseRoot = makeCase("wrong-type");
  writeManifest(caseRoot, validText.replace(
    /"paths": \[[\s\S]*?\n    \]/,
    "\"paths\": \"not-an-array\""
  ));
  try {
    validateLocalManifest(fso.BuildPath(caseRoot, "manifest.json"));
    throw new Error("wrong required field type should fail");
  } catch (error) {
    assert(error.message.indexOf("non-empty array") >= 0,
      "wrong required field type should be actionable");
  }

  caseRoot = makeCase("unsupported-major");
  writeManifest(caseRoot, validText.replace("\"contractVersion\": \"0.1\"",
    "\"contractVersion\": \"1.0\""));
  try {
    validateLocalManifest(fso.BuildPath(caseRoot, "manifest.json"));
    throw new Error("unsupported major should fail");
  } catch (error) {
    assert(error.message.indexOf("only contract version") >= 0,
      "unsupported major should be incompatible");
  }

  caseRoot = makeCase("unsupported-minor");
  writeManifest(caseRoot, validText.replace("\"contractVersion\": \"0.1\"",
    "\"contractVersion\": \"0.2\""));
  try {
    validateLocalManifest(fso.BuildPath(caseRoot, "manifest.json"));
    throw new Error("unsupported minor should fail");
  } catch (error) {
    assert(error.message.indexOf("only contract version") >= 0,
      "unsupported minor should be incompatible");
  }

  caseRoot = makeCase("missing-path");
  writeManifest(caseRoot, validText.replace(
    "\".github/agents/dharma.agent.md\"",
    "\"missing/file.md\""
  ));
  try {
    validateLocalManifest(fso.BuildPath(caseRoot, "manifest.json"));
    throw new Error("missing declared path should fail");
  } catch (error) {
    assert(error.message.indexOf("declared source path is missing") >= 0,
      "missing declared path should be actionable");
  }

  WScript.Echo("Consumer contract readiness tests passed.");
} catch (error) {
  WScript.Echo("Consumer contract readiness tests failed: " + error.message);
  WScript.Quit(1);
} finally {
  if (temporaryRoot && fso.FolderExists(temporaryRoot)) {
    fso.DeleteFolder(temporaryRoot, true);
  }
}
