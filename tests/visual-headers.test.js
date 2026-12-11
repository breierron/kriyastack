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
  var design = read("docs\\issue-98-visual-headers.md").replace(/\s+/g, " ");
  var roles = {
    sutra: ["सूत्र", "Sūtra", "thread"],
    dharma: ["धर्म", "Dharma", "order"],
    karma: ["कर्म", "Karma (lemma karman)", "action"],
    vidya: ["विद्या", "Vidyā", "knowledge"],
    raksha: ["रक्षा", "Rakṣā", "protection"],
    lekha: ["लेखा", "Lekhā", "line"]
  };
  var role;
  var surfaces = ["dark", "light"];

  assert(manifest.identityModel && manifest.identityModel.version === "1.0",
    "The additive identity model must remain available");
  for (role in roles) {
    if (roles.hasOwnProperty(role)) {
      var entry = manifest.roles[role];
      assert(entry && entry.asset === "assets/avatars/" + role + ".png",
        role + " must retain its canonical square icon");
      assert(entry.visualPersonality && entry.visualPersonality.assetVersion === "1.0",
        role + " must have versioned visual metadata");
      assert(entry.visualPersonality.scriptName === roles[role][0] &&
        entry.visualPersonality.iast === roles[role][1],
        role + " must record exact script and IAST");
      assert(entry.visualPersonality.meaning.indexOf(roles[role][2]) !== -1,
        role + " dictionary meaning must remain separate and explicit");
      assert(entry.visualPersonality.inspiration &&
        entry.visualPersonality.sourceReviewed === "2026-12-07" &&
        entry.visualPersonality.authorityBoundary,
        role + " must record metaphor, source date, and authority boundary");
      assert(entry.headers && entry.headers.sourceIcon === entry.asset &&
        entry.headers.assetVersion === "1.0" &&
        entry.headers.sourceReviewed === "2026-12-07",
        role + " header metadata must point to the canonical icon");
      for (var i = 0; i < surfaces.length; i += 1) {
        var header = entry.headers[surfaces[i]];
        assert(header && header.asset && header.alt && header.surface,
          role + " " + surfaces[i] + " header must have asset, alt, and surface");
        assert(header.alt.indexOf(entry.visualPersonality.scriptName) !== -1,
          role + " " + surfaces[i] + " alt text must identify the exact script form");
        if (role !== "sutra") {
          assert(header.alt.indexOf("Dictionary gloss") !== -1 &&
            header.alt.indexOf("project metaphor") !== -1,
            role + " " + surfaces[i] + " alt text must identify gloss and metaphor");
        }
        assert(fso.FileExists(fso.BuildPath(repositoryRoot, header.asset)),
          role + " " + surfaces[i] + " header file must exist");
        var svg = read(header.asset.replace(/\//g, "\\"));
        assert(svg.indexOf("<title") !== -1 && svg.indexOf("<desc") !== -1 &&
          svg.indexOf("data:image/png;base64,") !== -1 &&
          svg.indexOf("../avatars/" + role + ".png") === -1 &&
          svg.indexOf("https://raw.githubusercontent.com/breierron/kriyastack/main/assets/avatars/" +
            role + ".png") === -1,
          role + " " + surfaces[i] + " SVG must expose accessibility text and an embedded canonical icon");
        if (role !== "sutra") {
          assert(svg.indexOf("<metadata>") !== -1 &&
            svg.indexOf("Source/review date 2026-12-07") !== -1,
            role + " " + surfaces[i] + " SVG must expose version and source metadata");
        }
      }
      assert(design.indexOf(role) !== -1, role + " must be documented in the design note");
    }
  }
  assert(manifest.roles.sutra.headers.dark.asset === "assets/headers/sutra-github-dark.svg" &&
    manifest.roles.sutra.headers.light.asset === "assets/headers/sutra-wiki-light.svg",
    "Existing Sutra headers must remain discoverable");
  assert(manifest.roles.manava && manifest.roles.manava.headers &&
    manifest.roles.manava.headers.dark.asset === "assets/headers/manava-github-dark.svg" &&
    manifest.roles.manava.headers.light.asset === "assets/headers/manava-wiki-light.svg",
    "Abstract Manava must have both wide header surfaces");
  assert(manifest.roles.manava.visualPersonality &&
    manifest.roles.manava.visualPersonality.assetVersion === "1.0" &&
    manifest.roles.manava.visualPersonality.authorityBoundary,
    "Manava must have versioned visual metadata and an authority boundary");
  assert(manifest.roles.manava.headers.dark.alt.indexOf("abstract Mānava icon") !== -1 &&
    manifest.roles.manava.headers.light.alt.indexOf("abstract Mānava icon") !== -1,
    "Manava headers must preserve accessible abstract-role descriptions");
  assert(fso.FileExists(fso.BuildPath(repositoryRoot, manifest.roles.manava.headers.dark.asset)) &&
    fso.FileExists(fso.BuildPath(repositoryRoot, manifest.roles.manava.headers.light.asset)),
    "Manava wide header assets must exist");
  var allRoles = ["manava", "sutra", "dharma", "karma", "vidya", "raksha", "lekha"];
  for (i = 0; i < allRoles.length; i += 1) {
    role = allRoles[i];
    var darkAsset = manifest.roles[role].headers.dark.asset;
    var darkSvg = read(darkAsset.replace(/\//g, "\\"));
    assert(darkSvg.indexOf("data:image/png;base64,") !== -1 &&
      darkSvg.indexOf("../avatars/" + role + ".png") === -1 &&
      darkSvg.indexOf("https://raw.githubusercontent.com/breierron/kriyastack/main/assets/avatars/" +
        role + ".png") === -1,
      role + " dark header must embed its canonical PNG without external references");
  }
  assert(design.indexOf("The consistency path remains a proposal and read-only path") !== -1 &&
    design.indexOf("must never redraw, replace, publish, approve, retire, merge") !== -1 &&
    design.indexOf("unaffected") !== -1 &&
    design.indexOf("No unrelated documents were migrated") !== -1,
    "The design note must preserve consistency, security, and migration boundaries");

  WScript.Echo("Current-agent visual header metadata and documentation tests passed.");
} catch (error) {
  WScript.Echo("Current-agent visual header tests failed: " + error.message);
  WScript.Quit(1);
}
