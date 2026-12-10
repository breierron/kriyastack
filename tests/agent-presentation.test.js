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
  var expectedAgents = ["sutra", "dharma", "karma", "vidya", "raksha", "lekha"];
  var rosterRoles = ["manava", "sutra", "dharma", "karma", "vidya", "raksha", "lekha"];
  var i;
  var agent;
  var guidance;

  for (i = 0; i < expectedAgents.length; i += 1) {
    agent = expectedAgents[i];
    guidance = readText(".github\\agents\\" + agent + ".agent.md");
    assert(guidance.indexOf("[Agent: " + agent.charAt(0).toUpperCase() + agent.substring(1) + "]") !== -1,
      agent + " CLI guidance should identify the role in text");
    assert(guidance.indexOf("role-attribution.md") !== -1,
      agent + " guidance should link the canonical role-attribution guidance");
    assert(guidance.indexOf("explicitly dated and sourced handoff snapshot only") !== -1,
      agent + " guidance should restrict activity to sourced snapshots");
    assert(guidance.indexOf(manifest.roles[agent].headers.dark.asset) !== -1,
      agent + " GitHub comments should use the role's wide dark header path");
    assert(guidance.indexOf(manifest.roles[agent].headers.dark.alt) !== -1,
      agent + " GitHub comment header should preserve the manifest accessible metadata");
    assert(guidance.indexOf("authenticated `@breierron` account") !== -1,
      agent + " GitHub comments should identify the authenticated account");
    assert(guidance.indexOf("wide dark SVG is the standard GitHub/comment byline header") !== -1,
      agent + " should document the standard wide dark comment header");
    assert(guidance.indexOf("assets/headers/" + agent + "-wiki-light.svg") !== -1,
      agent + " should preserve the light Wiki/document header path");
  }

  assert(readme.indexOf("[Agent: Dharma]") !== -1 && readme.indexOf("[Agent: Karma]") !== -1,
    "CLI example should show identity changing when the selected agent changes");
  assert(readme.indexOf("Keep the text usable without terminal image support") !== -1,
    "CLI identity should have a text-only fallback");
  assert(readme.indexOf("GitHub author byline: `@breierron` (authenticated account)") !== -1,
    "GitHub example should distinguish the account byline from the speaking role");
  assert(readme.indexOf("assets/headers/karma-github-dark.svg") !== -1 &&
    readme.indexOf("**Karma** — implementation update.") !== -1,
    "GitHub example should use the wide header and label the speaking role");
  assert(readme.indexOf("Source: Issue #100") !== -1 &&
    readme.indexOf("Mānava retains approval and merge authority") !== -1,
    "GitHub example should show source, status, and authority limits");

  var canonical = readText("docs\\role-attribution.md");
  assert(canonical.indexOf("assets/headers/sutra-wiki-light.svg") !== -1 &&
    canonical.indexOf("Representative repository-document example") !== -1,
    "Canonical guidance should include a light repository-document example");
  assert(canonical.indexOf("meaningful `alt` text") !== -1 &&
    canonical.indexOf("exact manifest alt text") !== -1,
    "Header guidance should preserve accessible manifest-based text");

  var surfaces = ["dark", "light"];
  var surface;
  for (var expectedIndex = 0; expectedIndex < expectedAgents.length; expectedIndex += 1) {
    agent = expectedAgents[expectedIndex];
    assert(manifest.roles[agent].headers &&
      manifest.roles[agent].headers.dark &&
      manifest.roles[agent].headers.light,
      agent + " should define both header surfaces");
    for (surface = 0; surface < surfaces.length; surface += 1) {
      var header = manifest.roles[agent].headers[surfaces[surface]];
      assert(header.asset.indexOf("assets/headers/" + agent + "-") === 0 &&
        header.alt.length > 20 &&
        header.surface,
        agent + " " + surfaces[surface] + " header should resolve with accessible metadata");
    }
  }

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
    karma.headers.dark.asset + '" width="320" alt="' + karma.headers.dark.alt + '">';
  assert(readme.indexOf(karmaImage) !== -1,
    "GitHub example should render the approved wide Karma header with manifest alt text");

  var rosterStart = readme.indexOf("The initial roster has four core agents:");
  var rosterEnd = readme.indexOf(
    "Raksha and Lekha are preserved as **optional candidate specialist roles**.",
    rosterStart);
  assert(rosterStart !== -1 && rosterEnd !== -1,
    "README should retain a clearly bounded seven-role banner roster");
  var roster = readme.substring(rosterStart, rosterEnd);
  var bannerPattern = /<img src="(assets\/headers\/[^"]+)" width="(\d+)" alt="([^"]*)">/g;
  var banner;
  var bannerCount = 0;
  var bannerAssets = [];
  while ((banner = bannerPattern.exec(roster)) !== null) {
    bannerCount += 1;
    bannerAssets.push(banner[1]);
    assert(banner[2] === "640",
      "README roster banners should use the standardized 640px display width");
  }
  assert(bannerCount === rosterRoles.length,
    "README roster should contain exactly one banner for each of the seven roles");
  var expectedBannerAssets = [];
  for (i = 0; i < rosterRoles.length; i += 1) {
    expectedBannerAssets.push(manifest.roles[rosterRoles[i]].headers.dark.asset);
  }
  assert(bannerAssets.join(",") === expectedBannerAssets.join(","),
    "README roster should use all seven approved wide dark role banners in order");
  assert(!/\.png\b/i.test(roster),
    "README roster should not use square PNG avatars");

  for (i = 0; i < rosterRoles.length; i += 1) {
    agent = rosterRoles[i];
    var expectedHeader = manifest.roles[agent].headers.dark;
    var escapedAsset = expectedHeader.asset.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    var escapedAlt = expectedHeader.alt.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    var exactBanner = new RegExp(
      '<img src="' + escapedAsset + '" width="640" alt="' + escapedAlt + '">');
    assert(exactBanner.test(roster),
      agent + " roster banner should preserve the exact manifest asset and alt text");
    var escapedLabel = manifest.roles[agent].label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    assert(!(new RegExp("^### " + escapedLabel + "\\s*$", "m")).test(roster),
      agent + " should not have a redundant standalone heading above its banner");
  }
  assert(readme.indexOf("wide dark `*-github-dark.svg` header") !== -1 &&
    readme.indexOf("GitHub-supported HTML") !== -1,
    "GitHub byline guidance should require the wide dark HTML image presentation");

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
