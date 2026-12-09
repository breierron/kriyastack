const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const destinations = [
  ['docs/architecture/knowledge-model.md', '11-Kriya-Stack-Engineering-Principles-Agent-Knowledge'],
  ['docs/architecture/agentic-workflow-boundaries.md', '13-Kriya-Stack-Engineering-Principles-Agentic-Stacks'],
  ['docs/process/github-copilot.md', '14-Kriya-Stack-Engineering-Principles-GitHub-Copilot'],
  ['docs/process/cost-aware-workflows.md', '16-Kriya-Stack-Engineering-Principles-Cost-Aware-Workflows'],
  ['docs/process/architecture-to-issues.md', '17-Kriya-Stack-Engineering-Principles-Architecture-to-Issues-PRs'],
  ['docs/process/feedback-loops.md', '18-Kriya-Stack-Engineering-Principles-Feedback-Loops'],
];
const requiredMetadata = [
  'Status:',
  'Scope:',
  'Authority:',
  'Recorded:',
  'Provenance:',
  'Related Issues:',
  'Remaining uncertainty:',
  'Boundary:',
  'Initial Security Review:',
];

for (const [relativePath, wikiPage] of destinations) {
  const file = path.join(root, relativePath);
  assert.equal(fs.existsSync(file), true, `missing exact destination: ${relativePath}`);
  const text = fs.readFileSync(file, 'utf8');
  assert.match(text, /^\!\[.*\]\(\.\.\/\.\.\/assets\/headers\/karma-wiki-light\.svg\)/);
  for (const field of requiredMetadata) assert.match(text, new RegExp(`^> \\\\*\\\\*${field}`, 'm'));
  assert.match(text, new RegExp(`https://github\\.com/breierron/kriyastack/wiki/${wikiPage}`));
  assert.match(text, /Issue #106/);
  assert.match(text, /browser `localStorage` privacy/);
  assert.match(text, /GCP snapshot-integrity authentication/);
  assert.match(text, /ADC\/runtime permission boundaries/);
  assert.doesNotMatch(text, /Legacy|compatibility stub|legacy authority/i);
  for (const [, target] of text.matchAll(/\]\(([^)#]+\.md)(?:#[^)]+)?\)/g)) {
    if (/^[a-z]+:\/\//i.test(target)) continue;
    assert.equal(fs.existsSync(path.resolve(path.dirname(file), target)), true, `broken internal link in ${relativePath}: ${target}`);
  }
}

const files = destinations.map(([relativePath]) => fs.readFileSync(path.join(root, relativePath), 'utf8'));
assert.equal(files.filter((text) => text.includes('Legacy')).length, 0);
assert.equal(files.filter((text) => text.includes('compatibility stub')).length, 0);
console.log(`Validated ${destinations.length} exact Wiki migration destinations and metadata.`);
