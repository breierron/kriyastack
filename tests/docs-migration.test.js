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
  'Related Issues:',
  'Boundary:',
  'Initial Security Review:',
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
const securityReviewUrl = 'https://github.com/breierron/kriyastack/wiki/51-Kriya-Stack-Security-Review-Initial-2026-12-07';
const securityFindings = [
  'Browser `localStorage` contains unencrypted personal workout and Strava-derived data — **unaffected**.',
  'GCP snapshot integrity metadata is not independently authenticated — **unaffected**.',
  'ADC permissions depend on the runtime environment and are not independently constrained by application code — **unaffected**.',
];
const ownershipMetadata = new Map([
  ['docs/architecture/knowledge-model.md', ['Vidya', 'Dharma / Mānava']],
  ['docs/architecture/agentic-workflow-boundaries.md', ['Vidya', 'Dharma / Mānava']],
  ['docs/process/github-copilot.md', ['Sutra', 'Vidya / Dharma / Mānava']],
  ['docs/process/cost-aware-workflows.md', ['Vidya', 'Sutra / Dharma / Mānava']],
  ['docs/process/architecture-to-issues.md', ['Sutra', 'Dharma / Vidya / Mānava']],
  ['docs/process/feedback-loops.md', ['Sutra', 'Dharma / Vidya / Mānava']],
]);
const reviewCadence = 'When related guidance changes, and at other defined review points';
const authority = 'Mānava retains final product, architecture, publication, approval, and merge authority';

for (const [relativePath, wikiPage] of destinations) {
  const file = path.join(root, relativePath);
  assert.equal(fs.existsSync(file), true, `missing exact destination: ${relativePath}`);
  const text = fs.readFileSync(file, 'utf8');
  assert.match(text, /^\!\[.*\]\(\.\.\/\.\.\/assets\/headers\/karma-wiki-light\.svg\)/);
  for (const field of requiredMetadata) assert.match(text, new RegExp(`^> \\*\\*${field}`, 'm'));
  for (const field of requiredProvenance) assert.match(text, new RegExp(`^> \\*\\*${field}`, 'm'));
  assert.match(text, new RegExp(`https://github\\.com/breierron/kriyastack/wiki/${wikiPage}`));
  assert.match(text, /Issue #106/);
  assert.match(text, new RegExp(securityReviewUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  for (const finding of securityFindings) assert.match(text, new RegExp(finding.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  const [owner, reviewers] = ownershipMetadata.get(relativePath);
  assert.match(text, new RegExp(`^> \\*\\*Owner:\\*\\* ${owner}$`, 'm'));
  assert.match(text, new RegExp(`^> \\*\\*Reviewers:\\*\\* ${reviewers}$`, 'm'));
  assert.match(text, new RegExp(`^> \\*\\*Review cadence:\\*\\* ${reviewCadence}$`, 'm'));
  assert.match(text, new RegExp(`^> \\*\\*Authority:\\*\\* ${authority}$`, 'm'));
  assert.doesNotMatch(text, /Legacy|compatibility stub|legacy authority/i);
  for (const [, target] of text.matchAll(/\]\(([^)#]+\.md)(?:#[^)]+)?\)/g)) {
    if (/^[a-z]+:\/\//i.test(target)) continue;
    assert.equal(fs.existsSync(path.resolve(path.dirname(file), target)), true, `broken internal link in ${relativePath}: ${target}`);
  }
}

const files = destinations.map(([relativePath]) => fs.readFileSync(path.join(root, relativePath), 'utf8'));
assert.equal(files.filter((text) => text.includes('Legacy')).length, 0);
assert.equal(files.filter((text) => text.includes('compatibility stub')).length, 0);

const { execFileSync } = require('node:child_process');
const changedPaths = execFileSync('git', ['diff', '--name-only', 'origin/main...HEAD'], { encoding: 'utf8' })
  .trim().split(/\r?\n/).filter(Boolean);
const allowedPaths = new Set([
  ...destinations.map(([relativePath]) => relativePath),
  '.github/agents/dharma.agent.md',
  '.github/agents/karma.agent.md',
  '.github/agents/lekha.agent.md',
  '.github/agents/raksha.agent.md',
  '.github/agents/sutra.agent.md',
  '.github/agents/vidya.agent.md',
  '.github/skills/github-issue-lifecycle/SKILL.md',
  '.github/skills/github-pull-request-lifecycle/SKILL.md',
  '.github/skills/flow-review-standup/SKILL.md',
  '.github/skills/retrospective-decision-record/SKILL.md',
  '.github/pull_request_template.md',
  'README.md',
  'assets/avatars/manifest.json',
  'assets/headers/dharma-github-dark.svg',
  'assets/headers/dharma-wiki-light.svg',
  'assets/headers/karma-github-dark.svg',
  'assets/headers/karma-wiki-light.svg',
  'assets/headers/lekha-github-dark.svg',
  'assets/headers/lekha-wiki-light.svg',
  'assets/headers/manava-github-dark.svg',
  'assets/headers/manava-wiki-light.svg',
  'assets/headers/raksha-github-dark.svg',
  'assets/headers/raksha-wiki-light.svg',
  'assets/headers/sutra-github-dark.svg',
  'assets/headers/sutra-wiki-light.svg',
  'assets/headers/vidya-github-dark.svg',
  'assets/headers/vidya-wiki-light.svg',
  'docs/issue-48-roadmap-reconciliation.md',
  'docs/issue-122-retired-prototype-deletion.md',
  'docs/issue-96-visual-personality.md',
  'docs/issue-98-visual-headers.md',
  'docs/architecture/current-stack-and-sandbox-boundary.md',
  'docs/architecture/README.md',
  'docs/architecture/consuming-repository-extension-model.md',
  'docs/role-attribution.md',
  'docs/process/change-impact-checklists.md',
  'docs/issue-141-consumer-contract-readiness.md',
  'tests/consumer-contract-readiness.test.js',
  'tests/fixtures/consumer-contract/expected-results.json',
  'tests/fixtures/consumer-contract/manifest.json',
  'tests/agent-presentation.test.js',
  'tests/approval-gate.test.js',
  'tests/candidate-agents.test.js',
  'tests/change-impact-workflow.test.js',
  'tests/docs-migration.test.js',
  'tests/authorship-provenance.test.js',
  'tests/header-embedded-assets.test.js',
  'tests/role-attribution.test.js',
  'tests/security-guidance.test.js',
  'tests/skills.test.js',
  'tests/vidya-agent.test.js',
  'tests/visual-headers.test.js',
]);
for (const changedPath of changedPaths) {
  assert.equal(allowedPaths.has(changedPath), true, `out-of-scope changed path: ${changedPath}`);
}
console.log(`Validated ${destinations.length} exact Wiki migration destinations and metadata.`);
