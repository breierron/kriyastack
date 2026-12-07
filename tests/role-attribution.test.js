var fso = new ActiveXObject("Scripting.FileSystemObject");
var repositoryRoot = fso.GetParentFolderName(fso.GetParentFolderName(WScript.ScriptFullName));

function read(relativePath) {
  return fso.OpenTextFile(fso.BuildPath(repositoryRoot, relativePath), 1).ReadAll();
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

try {
  var canonical = read("docs\\role-attribution.md").replace(/\s+/g, " ");
  var readme = read("README.md");
  var references = [
    ".github\\skills\\github-issue-lifecycle\\SKILL.md",
    ".github\\skills\\github-pull-request-lifecycle\\SKILL.md",
    ".github\\agents\\sutra.agent.md",
    ".github\\agents\\dharma.agent.md",
    ".github\\agents\\karma.agent.md",
    ".github\\agents\\vidya.agent.md"
  ];
  var index;
  var guidance;

  assert(canonical.indexOf("canonical repository guidance") !== -1,
    "The canonical attribution guidance should identify itself");
  assert(canonical.indexOf("GitHub continues to show the authenticated account") !== -1 &&
    canonical.indexOf("comment or document author") !== -1,
    "Canonical guidance should preserve the authenticated GitHub byline");
  assert(canonical.indexOf("not a formal GitHub review event") !== -1,
    "Canonical guidance should distinguish labelled comments from formal reviews");
  assert(canonical.indexOf("Ron remains the human owner") !== -1 &&
    canonical.indexOf("final product, architecture, approval, and merge authority") !== -1,
    "Canonical guidance should preserve Ron's authority");
  assert(canonical.indexOf("assets/avatars/manifest.json") !== -1 &&
    canonical.indexOf("exact avatar asset and alt text") !== -1,
    "Canonical guidance should preserve manifest-based attribution");
  assert(readme.indexOf("docs/role-attribution.md") !== -1,
    "README should link the canonical attribution guidance");
  assert(readme.indexOf("not a formal") !== -1 &&
    readme.indexOf("GitHub review event") !== -1,
    "README should retain the formal-review limitation");

  for (index = 0; index < references.length; index += 1) {
    guidance = read(references[index]).replace(/\s+/g, " ");
    assert(guidance.indexOf("role-attribution.md") !== -1,
      references[index] + " should link the canonical attribution guidance");
    assert(guidance.indexOf("authenticated") !== -1 &&
      guidance.indexOf("account") !== -1,
      references[index] + " should preserve authenticated-account attribution");
    assert(guidance.indexOf("formal GitHub review event") !== -1,
      references[index] + " should preserve the formal-review limitation");
  }

  WScript.Echo("Canonical role-attribution and formal-review guidance tests passed.");
} catch (error) {
  WScript.Echo("Canonical role-attribution and formal-review guidance tests failed: " +
    error.message);
  WScript.Quit(1);
}
