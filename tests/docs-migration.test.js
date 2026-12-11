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
const retiredWikiPages = [
  ...destinations.map(([, wikiPage]) => wikiPage),
  '00-Kriya-Stack-Rollout-Map',
  '10-Kriya-Stack-Engineering-Principles',
  '12-Kriya-Stack-Engineering-Principles-Workflow-Quality',
  '15-Kriya-Stack-Engineering-Principles-Clean-Code',
];
const issueRecord = '[Issue #161](https://github.com/breierron/kriyastack/issues/161)';
const requiredMetadata = [
  'Status:',
  'Scope:',
  'Authority:',
  'Recorded:',
  'Related Issues:',
  'Boundary:',
  'Initial Security Review:',
  'Owner:',
  'Reviewers:',
  'Review cadence:',
];
const requiredProvenance = [
  'Role:',
  'Authenticated account:',
  'Date:',
  'Contribution:',
  'Public rationale:',
  'Craft and learning note:',
  'Sources:',
  'Status:',
  'Uncertainty and limits:',
  'Authority:',
];
for (const [relativePath, wikiPage] of destinations) {
  const file = path.join(root, relativePath);
  assert.equal(fs.existsSync(file), true, `missing exact destination: ${relativePath}`);
  const text = fs.readFileSync(file, 'utf8');
  for (const field of [...requiredMetadata, ...requiredProvenance]) {
    assert.match(text, new RegExp(`^> \\*\\*${field}\\*\\*[ \\t]*\\S`, 'm'), `missing or empty ${field} in ${relativePath}`);
  }
  assert.ok(text.includes(`\`${wikiPage}\` (${issueRecord})`), `missing Wiki source identifier or Issue #161 record in ${relativePath}`);
  for (const retiredPage of retiredWikiPages) {
    assert.ok(!text.includes(`/breierron/kriyastack/wiki/${retiredPage}`), `retired Wiki link in ${relativePath}: ${retiredPage}`);
  }
  assert.match(text, /Issue #106/);
  for (const [, target] of text.matchAll(/\]\(([^)#]+\.md)(?:#[^)]+)?\)/g)) {
    if (/^[a-z]+:\/\//i.test(target)) continue;
    assert.equal(fs.existsSync(path.resolve(path.dirname(file), target)), true, `broken internal link in ${relativePath}: ${target}`);
  }
}

console.log(`Validated ${destinations.length} exact Wiki migration destinations and metadata.`);
