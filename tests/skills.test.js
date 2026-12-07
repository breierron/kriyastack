var fso = new ActiveXObject("Scripting.FileSystemObject");
var repositoryRoot = fso.GetParentFolderName(fso.GetParentFolderName(WScript.ScriptFullName));

function read(relativePath) {
  return fso.OpenTextFile(fso.BuildPath(repositoryRoot, relativePath), 1).ReadAll()
    .replace(/\s+/g, " ");
}

function readRaw(relativePath) {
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

function manifestRole(manifestText, role) {
  var roleMatch = new RegExp(
    '"' + role + '"\\s*:\\s*\\{([\\s\\S]*?)\\n\\s*\\}', "i"
  ).exec(manifestText);
  if (!roleMatch) {
    throw new Error("Missing role in avatar manifest: " + role);
  }
  function value(name) {
    var match = new RegExp('"' + name + '"\\s*:\\s*"([^"]+)"', "i").exec(roleMatch[1]);
    if (!match) {
      throw new Error("Missing " + name + " for avatar role: " + role);
    }
    return match[1];
  }
  return { label: value("label"), asset: value("asset"), alt: value("alt") };
}

try {
  var skills = [
    "github-issue-lifecycle",
    "github-pull-request-lifecycle",
    "flow-review-standup"
  ];
  var requiredText = [
    "README",
    "role-specific",
    "same",
    "@breierron",
    "acceptance criteria",
    "Closes #<number>",
    "Dharma",
    "Ron",
    "merge authority",
    "automatic Issue or pull-request monitoring"
  ];
  var index;
  var text;
  var manifestText = readRaw("assets\\avatars\\manifest.json");
  var roleFiles = ["sutra", "dharma", "karma", "vidya"];
  var roleIndex;
  var role;
  var roleText;

  for (index = 0; index < skills.length; index += 1) {
    text = read(".github\\skills\\" + skills[index] + "\\SKILL.md");
    assert(text.indexOf("---") === 0, skills[index] + " should have frontmatter");
    assertContains(text, "name: " + skills[index], skills[index] + " should declare its name");
    assertContains(text, "description:", skills[index] + " should declare a description");
    if (skills[index] === "github-issue-lifecycle" ||
        skills[index] === "github-pull-request-lifecycle") {
      for (var requiredIndex = 0; requiredIndex < requiredText.length; requiredIndex += 1) {
        assertContains(text, requiredText[requiredIndex],
          skills[index] + " should preserve lifecycle guidance");
      }
    }
    assert(text.indexOf("automatic monitoring") < 0,
      skills[index] + " should not imply automatic monitoring");
    if (skills[index] === "github-pull-request-lifecycle") {
      assertContains(text, "three",
        "The pull-request skill should document the review-cycle limit");
      var handoffTerms = [
        "Optional implementation handoff/evidence checklist",
        "Issue and approved scope",
        "same-Issue Ron approval verified",
        "validation performed and limitations",
        "applicable security status",
        "current commit and pull request",
        "Dharma's conclusion",
        "Ron's remaining decision",
        "Verification before authority",
        "current repository, Wiki, Issue, and pull-request facts",
        "recommendations are advisory",
        "memory or Chronicle output",
        "approved decisions require an explicit current approval record",
        "Neither memory nor Chronicle output authorizes"
      ];
      for (var handoffIndex = 0; handoffIndex < handoffTerms.length; handoffIndex += 1) {
        assertContains(text, handoffTerms[handoffIndex],
          "The pull-request skill should define optional evidence guidance");
      }
    }
    assert(text.indexOf("skill invocation authorizes") >= 0 ||
      text.indexOf("skill does not create") >= 0 ||
      text.indexOf("do not create a second") >= 0 ||
      text.indexOf("do not create a separate") >= 0,
      skills[index] + " should not create an authority layer");
    assertContains(text, "Agent attribution",
      skills[index] + " should define agent attribution");
    assertContains(text, "role-attribution.md",
      skills[index] + " should link the canonical attribution guidance");
    assertContains(text, "assets/avatars/manifest.json",
      skills[index] + " should require manifest avatar metadata");
    if (skills[index] === "flow-review-standup") {
      var flowTerms = [
        "read-only",
        "Snapshot:",
        "Active:",
        "Last-known:",
        "Blocked:",
        "Aging:",
        "Unknown:",
        "Next pull:",
        "Ron decision needed:",
        "source's timestamp",
        "not a scheduled",
        "Do not infer a state transition",
        "Judgment notes",
        "No Issue, PR, label, comment, dependency",
        "unaffected"
      ];
      for (var flowIndex = 0; flowIndex < flowTerms.length; flowIndex += 1) {
        assertContains(text, flowTerms[flowIndex],
          "The flow-review skill should preserve bounded evidence guidance");
      }
    }
  }

  for (roleIndex = 0; roleIndex < roleFiles.length; roleIndex += 1) {
    role = roleFiles[roleIndex];
    roleText = read(".github\\agents\\" + role + ".agent.md");
    var manifestRoleData = manifestRole(manifestText, role);
    assertContains(roleText, "authored document section",
      role + " should define document attribution");
    assertContains(roleText, "**" + manifestRoleData.label + "**",
      role + " should use its bold approved label");
    assertContains(roleText, manifestRoleData.asset,
      role + " should use its approved avatar asset");
    assertContains(roleText, 'alt="' + manifestRoleData.alt + '"',
      role + " should use the exact approved avatar alt text");
    assertContains(roleText, "role-attribution.md",
      role + " should link the canonical attribution guidance");
  }

  WScript.Echo("Copilot skill discovery and lifecycle guidance tests passed.");
} catch (error) {
  WScript.Echo("Copilot skill discovery and lifecycle guidance tests failed: " + error.message);
  WScript.Quit(1);
}
