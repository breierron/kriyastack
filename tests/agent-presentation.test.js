var fso = new ActiveXObject("Scripting.FileSystemObject");
var repositoryRoot = fso.GetParentFolderName(fso.GetParentFolderName(WScript.ScriptFullName));

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function readText(relativePath) {
  return fso.OpenTextFile(fso.BuildPath(repositoryRoot, relativePath), 1).ReadAll();
}

try {
  var readme = readText("README.md");
  var manifest = new Function("return (" + readText("assets\\avatars\\manifest.json") + ");")();
  var expectedAgents = ["sutra", "dharma", "karma", "vidya"];
  var i;
  var agent;
  var guidance;

  for (i = 0; i < expectedAgents.length; i += 1) {
    agent = expectedAgents[i];
    guidance = readText(".github\\agents\\" + agent + ".agent.md");
    assert(guidance.indexOf("[Agent: " + agent.charAt(0).toUpperCase() + agent.substring(1) + "]") !== -1,
      agent + " CLI guidance should identify the role in text");
    assert(guidance.indexOf("authenticated account remains the author") !== -1,
      agent + " guidance should preserve the real GitHub author");
    assert(guidance.indexOf("explicitly dated and sourced handoff snapshot only") !== -1,
      agent + " guidance should restrict activity to sourced snapshots");
    if (agent !== "vidya") {
      assert(guidance.indexOf('<img src="..." width="96" alt="...">') !== -1,
        agent + " avatar guidance should use compact 96px HTML images");
    }
  }
  assert(readText(".github\\agents\\vidya.agent.md").indexOf("do not use another role's avatar") !== -1,
    "Unapproved Vidya artwork should not be implied or substituted");

  assert(readme.indexOf("[Agent: Dharma]") !== -1 && readme.indexOf("[Agent: Karma]") !== -1,
    "CLI example should show identity changing when the selected agent changes");
  assert(readme.indexOf("Keep the text usable without terminal image support") !== -1,
    "CLI identity should have a text-only fallback");
  assert(readme.indexOf("GitHub author byline: `@breierron` (authenticated account)") !== -1,
    "GitHub example should distinguish the account byline from the speaking role");
  assert(readme.indexOf("Comment body: **Karma**") !== -1,
    "GitHub example should label the speaking role in the comment body");

  for (agent in manifest.roles) {
    if (manifest.roles.hasOwnProperty(agent)) {
      var entry = manifest.roles[agent];
      assert(entry.asset.indexOf("assets/avatars/" + agent + ".png") !== -1,
        agent + " should resolve to its approved role avatar");
      assert(entry.alt && entry.alt.length > 10,
        agent + " should have useful alt text in the manifest");
    }
  }

  var karma = manifest.roles.karma;
  var karmaImage = '<img src="https://raw.githubusercontent.com/breierron/kriyastack/main/' +
    karma.asset + '" width="96" alt="' + karma.alt + '">';
  assert(readme.indexOf(karmaImage) !== -1,
    "GitHub example should render the approved Karma image compactly with manifest alt text");
  assert(readme.indexOf("width=\"96\"") !== -1 &&
    readme.indexOf("GitHub-supported HTML") !== -1,
    "GitHub avatar guidance should require compact 96px HTML image presentation");

  assert(readme.indexOf("ACTIVE (snapshot)") !== -1 &&
    readme.indexOf("COMPLETE (snapshot)") !== -1 &&
    readme.indexOf("BLOCKED (snapshot)") !== -1,
    "Only the three approved handoff snapshot states should be documented");
  assert(readme.indexOf("<ISO-8601 timestamp>") !== -1 &&
    readme.indexOf("<handoff event or comment>") !== -1,
    "Status format should require a timestamp and known source");
  assert(readme.indexOf("Do not") !== -1 && readme.indexOf("imply live sensing") !== -1 &&
    readme.indexOf("update or remove the existing snapshot") !== -1,
    "Status guidance should prohibit live sensing and stale snapshots");

  WScript.Echo("Agent identity and handoff-snapshot presentation tests passed.");
} catch (error) {
  WScript.Echo("Agent presentation tests failed: " + error.message);
  WScript.Quit(1);
}
