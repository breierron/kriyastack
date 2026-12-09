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
  var documentText = read("docs\\issue-96-visual-personality.md");
  var flattened = documentText.replace(/\s+/g, " ");
  var concepts = sutra.visualPersonality.concepts;

  assert(manifest.identityModel && manifest.identityModel.version === "1.0",
    "Manifest should expose the additive identity-model metadata");
  assert(sutra.asset === "assets/avatars/sutra.png",
    "The canonical Sutra square icon path must remain stable");
  assert(sutra.headers && sutra.headers.dark.asset === "assets/headers/sutra-github-dark.svg" &&
    sutra.headers.light.asset === "assets/headers/sutra-wiki-light.svg",
    "The #95 Sutra headers must remain mapped");
  assert(sutra.visualPersonality.scriptName === "सूत्र" &&
    sutra.visualPersonality.meaning === "thread / connecting line",
    "Sutra language metadata should remain explicit");
  assert(concepts.length === 2 && concepts[0].version === "1.0" &&
    concepts[0].status === "current" && concepts[1].version === "1.1-concept" &&
    concepts[1].asset === null,
    "The manifest should contain only the current asset and one uncreated concept");
  assert(flattened.indexOf("read-only consistency drift-check proposal") !== -1 &&
    flattened.indexOf("Stopping conditions") !== -1 &&
    flattened.indexOf("False positives") !== -1 &&
    flattened.indexOf("Human decision points") !== -1,
    "The design should define the bounded consistency proposal");
  assert(flattened.indexOf("No new image, agent, automation, image generator") !== -1 &&
    flattened.indexOf("Monier-Williams Sanskrit-English Dictionary") !== -1,
    "The design should preserve scope, authority, and source limits");
  assert(sutra.visualPersonality.prohibitedSignals.join(" ").indexOf(
    "No visual cue of product, architecture, approval") !== -1,
    "Manifest should preserve prohibited authority signals");

  WScript.Echo("Sutra visual-personality and read-only consistency proposal tests passed.");
} catch (error) {
  WScript.Echo("Sutra visual-personality tests failed: " + error.message);
  WScript.Quit(1);
}
