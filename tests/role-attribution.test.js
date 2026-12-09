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
    ".github\\agents\\vidya.agent.md",
    ".github\\agents\\raksha.agent.md",
    ".github\\agents\\lekha.agent.md"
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
  assert(canonical.indexOf("Mānava remains the human owner") !== -1 &&
    canonical.indexOf("final product, architecture, approval, and merge authority") !== -1,
    "Canonical guidance should preserve Mānava's authority");
  assert(canonical.indexOf("assets/avatars/manifest.json") !== -1 &&
    canonical.indexOf("exact avatar asset and alt text") !== -1,
    "Canonical guidance should preserve manifest-based attribution");
  assert(canonical.indexOf("wide dark header") !== -1 &&
    canonical.indexOf("assets/headers/karma-github-dark.svg") !== -1 &&
    canonical.indexOf("direct square PNG only as a rendering fallback") !== -1,
    "GitHub comment guidance should use the standard wide dark header");
  assert(readme.indexOf("docs/role-attribution.md") !== -1,
    "README should link the canonical attribution guidance");
  assert(readme.indexOf("not a formal") !== -1 &&
    readme.indexOf("GitHub review event") !== -1,
    "README should retain the formal-review limitation");

  for (index = 0; index < references.length; index += 1) {
    guidance = read(references[index]).replace(/\s+/g, " ");
    assert(guidance.indexOf("role-attribution.md") !== -1,
      references[index] + " should link the canonical attribution guidance");
    if (references[index].indexOf(".github\\skills\\") !== -1) {
      assert(guidance.indexOf("not a formal GitHub review event") === -1 &&
        guidance.indexOf("independent account, identity, authority") === -1,
        references[index] + " should not duplicate canonical attribution rules");
    } else {
      assert(guidance.indexOf("exact manifest accessible metadata") !== -1 &&
        guidance.indexOf("assets/headers/") !== -1 &&
        guidance.indexOf("GitHub-supported HTML") !== -1,
        references[index] + " should preserve local byline presentation guidance");
    }
  }

  WScript.Echo("Canonical role-attribution and formal-review guidance tests passed.");
} catch (error) {
  WScript.Echo("Canonical role-attribution and formal-review guidance tests failed: " +
    error.message);
  WScript.Quit(1);
}
