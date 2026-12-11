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
  var manifest = new Function("return (" + read("assets\\avatars\\manifest.json") + ");")();
  var sutra = manifest.roles.sutra;
  var pilot = read("docs\\issue-94-authorship-standard.md");
  var pilotFlat = pilot.replace(/\s+/g, " ");
  var canonical = read("docs\\role-attribution.md");
  var dark = read("assets\\headers\\sutra-github-dark.svg");
  var light = read("assets\\headers\\sutra-wiki-light.svg");
  var requiredFields = [
    "Role", "Authenticated account", "Date", "Contribution",
    "Public rationale", "Craft and learning note", "Sources", "Status",
    "Uncertainty and limits", "Authority"
  ];
  var i;

  assert(sutra.headers && sutra.headers.name === "SŪTRA" &&
    sutra.headers.script === "सूत्र" &&
    sutra.headers.definition === "thread / connecting line",
    "Manifest should contain the approved Sutra header identity");
  assert(sutra.headers.inspiration &&
    sutra.headers.sourceIcon === sutra.asset,
    "Manifest should preserve inspiration and the existing square icon source");

  assert(dark.indexOf("data:image/png;base64,") !== -1 &&
    light.indexOf("data:image/png;base64,") !== -1 &&
    dark.indexOf("../avatars/sutra.png") === -1 &&
    light.indexOf("../avatars/sutra.png") === -1,
    "Both headers should embed the existing square Sutra icon");
  assert(dark.indexOf(">SŪTRA</text>") !== -1 && dark.indexOf("सूत्र") !== -1 &&
    dark.indexOf("thread / connecting line") !== -1,
    "Dark header should contain the approved identity text");
  assert(light.indexOf(">SŪTRA</text>") !== -1 && light.indexOf("सूत्र") !== -1 &&
    light.indexOf("thread / connecting line") !== -1,
    "Light header should contain the approved identity text");

  for (i = 0; i < requiredFields.length; i += 1) {
    assert(pilot.indexOf("**" + requiredFields[i] + ":**") !== -1,
      "Pilot should contain the " + requiredFields[i] + " field");
  }
  assert(canonical.indexOf("private chain-of-thought") !== -1 &&
    canonical.indexOf("historical record") !== -1 &&
    canonical.indexOf("read-only drift") !== -1 &&
    canonical.indexOf("must not rewrite") !== -1,
    "Canonical guidance should preserve provenance and drift limits");
  assert(pilotFlat.indexOf("no Wiki publication is claimed") !== -1 &&
    pilotFlat.indexOf("No prior documents were migrated") !== -1 &&
    pilotFlat.indexOf("does not create new agents") !== -1,
    "Pilot should record Wiki limitation and migration/drift boundaries");

  WScript.Echo("Authorship provenance, Sutra header, and drift guidance tests passed.");
} catch (error) {
  WScript.Echo("Authorship provenance tests failed: " + error.message);
  WScript.Quit(1);
}
