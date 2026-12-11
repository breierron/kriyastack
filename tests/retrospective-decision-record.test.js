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

function assertContains(text, expected, message) {
  assert(text.indexOf(expected) >= 0, message + " (missing: " + expected + ")");
}

try {
  var text = read(".github\\skills\\retrospective-decision-record\\SKILL.md");
  var manifest = new Function("return (" + read("assets\\avatars\\manifest.json") + ");")();
  var header = manifest.roles.karma.headers.light;
  assert(text.indexOf("---") === 0, "The retrospective skill should have frontmatter");
  assertContains(text, "name: retrospective-decision-record",
    "The skill should declare its discoverable name");
  assertContains(text, "description:", "The skill should declare a description");
  assertContains(text, "complete current Wiki",
    "The skill should require current Wiki discovery");
  assertContains(text, "Verify it against current Issue, pull-request, repository, and",
    "The skill should verify advisory history against current records");
  assertContains(text, "memory", "The skill should mention memory as advisory");
  assertContains(text, "Chronicle", "The skill should mention Chronicle as advisory");
  assertContains(text, "distinct from",
    "The skill should stay distinct from the handoff checklist");
  assertContains(text, "Issue #49",
    "The skill should identify the handoff checklist issue");
  assertContains(text, "Context and outcome",
    "The skill should define the minimum record structure");
  assertContains(text, "Produce a draft or advisory record",
    "The skill should define its output as advisory");
  assertContains(text, "does not authorize implementation, create an Issue,",
    "The skill should not authorize implementation or Issue creation");
  assertContains(text, "Wiki pages, memory, Chronicle entries",
    "The skill should not authorize Wiki or record publication");
  assertContains(text, "automatic monitoring",
    "The skill should preserve the no-automatic-monitoring boundary");
  assert(header.asset === "assets/headers/karma-wiki-light.svg" && header.alt,
    "The manifest should define the approved Karma light header and alt text");
  assertContains(text,
    '<img src="https://raw.githubusercontent.com/breierron/kriyastack/main/' +
      header.asset + '" alt="' + header.alt + '"> **Karma**',
    "The skill should use the approved Karma light header with exact manifest alt text and bold attribution");
  assertContains(text, "Signed: Karma",
    "The skill should include signed Karma attribution");
  WScript.Echo("Retrospective and decision-record skill contract passed.");
} catch (error) {
  WScript.Echo("Retrospective and decision-record skill contract failed: " + error.message);
  WScript.Quit(1);
}
