const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const roles = ['manava', 'sutra', 'dharma', 'karma', 'vidya', 'raksha', 'lekha'];
const surfaces = ['github-dark', 'wiki-light'];

for (const role of roles) {
  const png = fs.readFileSync(path.join(root, 'assets', 'avatars', `${role}.png`));
  const expected = png.toString('base64');
  for (const surface of surfaces) {
    const headerPath = path.join(root, 'assets', 'headers', `${role}-${surface}.svg`);
    const svg = fs.readFileSync(headerPath, 'utf8');
    const match = svg.match(/<image href="data:image\/png;base64,([^"]+)"/);
    assert.ok(match, `${role} ${surface} header must embed a PNG data URI`);
    assert.equal(match[1], expected, `${role} ${surface} must embed its canonical PNG bytes`);
    assert.doesNotMatch(svg, /href="(?:https?:|\.\.\/avatars\/)/,
      `${role} ${surface} must not nest an external avatar reference`);
  }
}

console.log('All wide headers embed their exact canonical PNG assets.');
