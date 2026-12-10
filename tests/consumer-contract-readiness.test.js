const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const repositoryRoot = path.join(__dirname, '..');
const fixtureRoot = path.join(__dirname, 'fixtures', 'consumer-contract');
const manifestFixturePath = path.join(fixtureRoot, 'manifest.json');
const expectedResultsPath = path.join(fixtureRoot, 'expected-results.json');
const sourceRef = '5db7a0ba5e25aad86d8cebe4d8b4899d8a526ed5';
const sourceRepository = 'https://github.com/breierron/kriyastack';
const expectedPaths = [
  '.github/agents/dharma.agent.md',
  '.github/agents/karma.agent.md',
  '.github/agents/sutra.agent.md',
  '.github/agents/vidya.agent.md',
  '.github/skills/github-issue-lifecycle/SKILL.md',
  '.github/skills/github-pull-request-lifecycle/SKILL.md',
  'assets/avatars/manifest.json',
  'docs/role-attribution.md',
];
const expectedCapabilities = {
  roles: ['dharma', 'karma', 'sutra', 'vidya'],
  lifecycle: [
    'issue-capture',
    'approval-gate',
    'implementation-pr',
    'review-handoff',
    'human-merge-decision',
  ],
  attribution: [
    'role-labels',
    'avatar-metadata',
    'authenticated-author-record',
  ],
};

function readText(filePath) {
  return fs.readFileSync(filePath, 'utf8');
}

function readJson(filePath) {
  return JSON.parse(readText(filePath));
}

function writeJson(filePath, value) {
  fs.writeFileSync(filePath, `${JSON.stringify(value, null, 2)}\n`);
}

function result(classification, message, exitStatus) {
  return { classification, message, exitStatus };
}

function fail(classification, message) {
  return result(classification, message, 1);
}

function safeRelativePath(value) {
  if (typeof value !== 'string' || value.length === 0 ||
      value.startsWith('/') || value.includes('\\') ||
      value.includes(':')) {
    return false;
  }
  const segments = value.split('/');
  return segments.every((segment) => segment.length > 0 &&
    segment !== '.' && segment !== '..');
}

function pathInside(root, relativePath) {
  const absoluteRoot = path.resolve(root);
  const absolutePath = path.resolve(root, ...relativePath.split('/'));
  return absolutePath === absoluteRoot ||
    absolutePath.startsWith(`${absoluteRoot}${path.sep}`);
}

function assertExactArray(actual, expected, label) {
  assert.deepEqual([...actual].sort(), [...expected].sort(), label);
}

function validateLocalManifest(consumerRoot) {
  const manifestPath = path.join(consumerRoot, '.kriya-stack', 'manifest.json');
  if (!fs.existsSync(manifestPath)) {
    return result('no integration', 'manifest is absent', 0);
  }

  let manifest;
  try {
    manifest = readJson(manifestPath);
  } catch (error) {
    return fail('invalid contract', `malformed JSON: ${error.message}`);
  }

  if (!manifest || typeof manifest !== 'object' ||
      Array.isArray(manifest)) {
    return fail('invalid contract', 'manifest must be a JSON object');
  }
  if (manifest.contractVersion !== '0.1') {
    return fail('incompatible contract',
      'only contract version 0.1 is supported');
  }
  if (!manifest.source || typeof manifest.source !== 'object' ||
      Array.isArray(manifest.source)) {
    return fail('invalid contract', 'source is required');
  }
  if (typeof manifest.source.repository !== 'string' ||
      manifest.source.repository.length === 0) {
    return fail('invalid contract', 'source.repository is required');
  }
  if (typeof manifest.source.ref !== 'string' ||
      !/^[0-9a-f]{40}$/.test(manifest.source.ref)) {
    return fail('invalid contract',
      'source.ref must be a full commit SHA');
  }
  if (!Array.isArray(manifest.source.paths) ||
      manifest.source.paths.length === 0) {
    return fail('invalid contract',
      'source.paths must be a non-empty array');
  }

  const seenPaths = new Set();
  for (const declaredPath of manifest.source.paths) {
    if (!safeRelativePath(declaredPath)) {
      return fail('invalid contract',
        `unsafe declared path: ${declaredPath}`);
    }
    if (seenPaths.has(declaredPath)) {
      return fail('invalid contract',
        `duplicate declared path: ${declaredPath}`);
    }
    seenPaths.add(declaredPath);
    if (!pathInside(consumerRoot, declaredPath) ||
        !fs.existsSync(path.join(consumerRoot, ...declaredPath.split('/')))) {
      return fail('invalid contract',
        `declared source path is missing: ${declaredPath}`);
    }
  }

  if (!manifest.capabilities || typeof manifest.capabilities !== 'object' ||
      Array.isArray(manifest.capabilities)) {
    return fail('invalid contract', 'capabilities is required');
  }
  for (const capabilityName of Object.keys(expectedCapabilities)) {
    if (!Array.isArray(manifest.capabilities[capabilityName])) {
      return fail('invalid contract',
        `capabilities.${capabilityName} must be an array`);
    }
    try {
      assertExactArray(manifest.capabilities[capabilityName],
        expectedCapabilities[capabilityName],
        `capabilities.${capabilityName} has unsupported values`);
    } catch (error) {
      return fail('invalid contract', error.message);
    }
  }

  if (manifest.localGuidance !== undefined) {
    if (!manifest.localGuidance ||
        typeof manifest.localGuidance !== 'object' ||
        Array.isArray(manifest.localGuidance)) {
      return fail('invalid contract', 'localGuidance must be an object');
    }
    if (!safeRelativePath(manifest.localGuidance.path) ||
        typeof manifest.localGuidance.purpose !== 'string' ||
        manifest.localGuidance.purpose.length === 0) {
      return fail('invalid contract',
        'localGuidance requires a safe path and purpose');
    }
    const guidancePath = path.join(
      consumerRoot,
      ...manifest.localGuidance.path.split('/')
    );
    if (!pathInside(consumerRoot, manifest.localGuidance.path) ||
        !fs.existsSync(guidancePath)) {
      return fail('invalid contract',
        'localGuidance.path does not exist in the consumer snapshot');
    }
  }

  return result('ready', 'local contract is valid', 0);
}

function hashFile(filePath) {
  return crypto.createHash('sha256').update(fs.readFileSync(filePath))
    .digest('hex');
}

function verifyProvenance(consumerRoot, manifest, sourceRoot) {
  if (!sourceRoot || !fs.existsSync(sourceRoot)) {
    return fail('unavailable source',
      'controlled source snapshot is unavailable');
  }
  if (manifest.source.repository !== sourceRepository ||
      manifest.source.ref !== sourceRef) {
    return fail('source mismatch',
      'source identity or immutable reference does not match');
  }

  for (const declaredPath of manifest.source.paths) {
    const sourcePath = path.join(sourceRoot, ...declaredPath.split('/'));
    const consumerPath = path.join(consumerRoot, ...declaredPath.split('/'));
    if (!fs.existsSync(sourcePath) || !fs.existsSync(consumerPath) ||
        hashFile(sourcePath) !== hashFile(consumerPath)) {
      return fail('source mismatch',
        `snapshot content does not match source: ${declaredPath}`);
    }
  }
  return result('ready', 'snapshot matches the controlled source', 0);
}

function createConsumerRoot(tempRoot, manifest, options = {}) {
  const consumerRoot = path.join(tempRoot, options.name || 'consumer');
  fs.mkdirSync(path.join(consumerRoot, '.kriya-stack'), { recursive: true });
  writeJson(path.join(consumerRoot, '.kriya-stack', 'manifest.json'), manifest);
  if (Array.isArray(manifest.source && manifest.source.paths)) {
    for (const declaredPath of manifest.source.paths) {
      const sourcePath = path.join(repositoryRoot, ...declaredPath.split('/'));
      const consumerPath = path.join(consumerRoot, ...declaredPath.split('/'));
      if (!fs.existsSync(sourcePath)) {
        continue;
      }
      fs.mkdirSync(path.dirname(consumerPath), { recursive: true });
      fs.copyFileSync(sourcePath, consumerPath);
    }
  }
  if (manifest.localGuidance && options.guidanceText) {
    const guidancePath = path.join(
      consumerRoot,
      ...manifest.localGuidance.path.split('/')
    );
    fs.mkdirSync(path.dirname(guidancePath), { recursive: true });
    fs.writeFileSync(guidancePath, options.guidanceText);
  }
  return consumerRoot;
}

function expectedCaseMap(expected) {
  return new Map(expected.cases.map((testCase) => [testCase.name, testCase]));
}

function runCases() {
  const expected = readJson(expectedResultsPath);
  const validManifest = readJson(manifestFixturePath);
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'kriya-contract-'));
  const observed = new Map();

  try {
    const absentRoot = path.join(tempRoot, 'absent');
    fs.mkdirSync(absentRoot);
    observed.set('manifest-absent', validateLocalManifest(absentRoot));

    const validRoot = createConsumerRoot(tempRoot, validManifest, {
      name: 'valid',
    });
    observed.set('valid-manifest', validateLocalManifest(validRoot));

    const unknownOptionalManifest = {
      ...validManifest,
      futureOptional: true,
    };
    const unknownOptionalRoot = createConsumerRoot(
      tempRoot,
      unknownOptionalManifest,
      { name: 'unknown-optional' }
    );
    observed.set('supported-minor-with-unknown-optional-field',
      validateLocalManifest(unknownOptionalRoot));

    const malformedRoot = path.join(tempRoot, 'malformed');
    fs.mkdirSync(path.join(malformedRoot, '.kriya-stack'), { recursive: true });
    fs.writeFileSync(path.join(malformedRoot, '.kriya-stack', 'manifest.json'),
      "{'contractVersion':'0.1'}");
    observed.set('malformed-json', validateLocalManifest(malformedRoot));

    const missingRequiredRoot = createConsumerRoot(
      tempRoot,
      { contractVersion: '0.1', capabilities: {} },
      { name: 'missing-required' }
    );
    observed.set('missing-required-field',
      validateLocalManifest(missingRequiredRoot));

    const wrongTypeManifest = {
      ...validManifest,
      source: { ...validManifest.source, paths: 'not-an-array' },
    };
    const wrongTypeRoot = createConsumerRoot(
      tempRoot,
      wrongTypeManifest,
      { name: 'wrong-type' }
    );
    observed.set('wrong-required-field-type',
      validateLocalManifest(wrongTypeRoot));

    const unsupportedMajorRoot = createConsumerRoot(
      tempRoot,
      { ...validManifest, contractVersion: '1.0' },
      { name: 'unsupported-major' }
    );
    observed.set('unsupported-major-version',
      validateLocalManifest(unsupportedMajorRoot));

    const unsupportedMinorRoot = createConsumerRoot(
      tempRoot,
      { ...validManifest, contractVersion: '0.2' },
      { name: 'unsupported-minor' }
    );
    observed.set('unsupported-minor-version',
      validateLocalManifest(unsupportedMinorRoot));

    const missingPathManifest = {
      ...validManifest,
      source: {
        ...validManifest.source,
        paths: ['missing/file.md', ...validManifest.source.paths.slice(1)],
      },
    };
    const missingPathRoot = createConsumerRoot(
      tempRoot,
      missingPathManifest,
      { name: 'missing-path' }
    );
    observed.set('missing-declared-path',
      validateLocalManifest(missingPathRoot));

    const invalidGuidanceManifest = {
      ...validManifest,
      localGuidance: {
        path: '../outside.md',
        purpose: 'unsafe test path',
      },
    };
    const invalidGuidanceRoot = createConsumerRoot(
      tempRoot,
      invalidGuidanceManifest,
      { name: 'invalid-guidance' }
    );
    observed.set('invalid-local-guidance-path',
      validateLocalManifest(invalidGuidanceRoot));

    const missingGuidanceManifest = {
      ...validManifest,
      localGuidance: {
        path: '.github/kriya-stack.local.md',
        purpose: 'missing test guidance',
      },
    };
    const missingGuidanceRoot = createConsumerRoot(
      tempRoot,
      missingGuidanceManifest,
      { name: 'missing-guidance' }
    );
    observed.set('invalid-local-guidance-missing-file',
      validateLocalManifest(missingGuidanceRoot));

    const provenanceManifest = readJson(manifestFixturePath);
    observed.set('provenance-valid',
      verifyProvenance(validRoot, provenanceManifest, repositoryRoot));
    observed.set('unavailable-source',
      verifyProvenance(validRoot, provenanceManifest, null));
    const mismatchRoot = createConsumerRoot(
      tempRoot,
      provenanceManifest,
      { name: 'mismatch' }
    );
    const mismatchPath = path.join(mismatchRoot,
      '.github', 'agents', 'dharma.agent.md');
    fs.appendFileSync(mismatchPath, '\nprovenance mismatch fixture\n');
    observed.set('source-mismatch',
      verifyProvenance(mismatchRoot, provenanceManifest, repositoryRoot));

    const expectedMap = expectedCaseMap(expected);
    assert.equal(observed.size, expected.cases.length,
      'every expected case must execute exactly once');
    for (const [name, expectedCase] of expectedMap) {
      assert.ok(observed.has(name), `missing observed case: ${name}`);
      const actual = observed.get(name);
      assert.equal(actual.classification, expectedCase.classification,
        `${name} classification`);
      assert.equal(actual.exitStatus, expectedCase.exitStatus,
        `${name} exit status`);
      assert.ok(actual.message.length > 0, `${name} must report a result`);
    }
    for (const assertion of expected.boundaryAssertions) {
      assert.ok(typeof assertion === 'string' && assertion.length > 0,
        'boundary assertions must be recorded');
    }
  } finally {
    fs.rmSync(tempRoot, { recursive: true, force: true });
  }
}

runCases();
console.log('Consumer contract readiness tests passed.');
