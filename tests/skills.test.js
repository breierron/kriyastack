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
  var manifest = new Function("return (" + manifestText + ");")();
  if (!manifest.roles[role]) {
    throw new Error("Missing role in avatar manifest: " + role);
  }
  return manifest.roles[role];
}

try {
  var skills = [
    "github-issue-lifecycle",
    "github-pull-request-lifecycle",
    "flow-review-standup",
    "diagram-authoring"
  ];
  var commentHeaderSkills = [
    "github-issue-lifecycle",
    "github-pull-request-lifecycle"
  ];
  var documentHeaderSkills = [
    "retrospective-decision-record"
  ];
  var requiredText = [
    "README",
    "role-specific",
    "same",
    "@breierron",
    "acceptance criteria",
    "Closes #<number>",
    "Dharma",
    "Mānava",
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
  var headerIndex;
  var headerText;
  var karmaHeaderAlt;
  var karmaDocumentHeaderAlt;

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
      assertContains(text, "../../../README.md#issue-approval-gate",
        skills[index] + " should link the shared start and continuation gate");
      assertContains(text, "native `Todo`", skills[index] + " should require native Todo at start");
      assertContains(text, "no unresolved blocker", skills[index] + " should require a blocker check");
      assertContains(text, "recorded start", skills[index] + " should require start evidence for continuation");
      assertContains(text, "../../../docs/process/feedback-loops.md#flow",
        skills[index] + " should link the native PR transitions");
    }
    assert(text.indexOf("automatic monitoring") < 0,
      skills[index] + " should not imply automatic monitoring");
    if (skills[index] === "github-pull-request-lifecycle") {
      assertContains(text, "three",
        "The pull-request skill should document the review-cycle limit");
      var handoffTerms = [
        "Optional implementation handoff/evidence checklist",
        "Issue and approved scope",
        "same-Issue Mānava approval verified",
        "validation performed and limitations",
        "applicable security status",
        "current commit and pull request",
        "Dharma's conclusion",
        "Mānava's remaining decision",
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
    if (skills[index] === "github-issue-lifecycle") {
      assertContains(text, "[Make a change](../../ISSUE_TEMPLATE/implementation.md)",
        "The Issue skill should link the change template");
      assertContains(text, "[Research or decide](../../ISSUE_TEMPLATE/research.md)",
        "The Issue skill should link the research template");
      assertContains(text, "optional Markdown template by intended outcome, not by label",
        "Issue templates should be optional and chosen by intended outcome");
      assertContains(text, "non-closing reference if approved work remains after merge",
        "A PR should not close an Issue with work remaining");
    }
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
        "open native `Todo`, current same-Issue approval, and no unresolved blocker",
        "Mānava decision needed:",
        "source's timestamp",
        "not a scheduled",
        "Do not infer a state transition",
        "Judgment notes",
        "No Issue, PR, label, comment, dependency",
        "every agent-only or ambiguous trigger",
        "return the report and stop here; do not load the template",
        "build the public draft from scratch",
        "exact outgoing Markdown and every link",
        "make zero Wiki writes",
        "Only then return the entry link",
        "unaffected"
      ];
      for (var flowIndex = 0; flowIndex < flowTerms.length; flowIndex += 1) {
        assertContains(text.toLowerCase(), flowTerms[flowIndex].toLowerCase(),
          "The flow-review skill should preserve bounded evidence guidance");
      }
      var standupTemplate = readRaw("docs\\ceremonies\\standup-template.md");
      var ceremoniesIndex = read("docs\\ceremonies\\wiki\\Ceremonies.md");
      var standupsIndex = read("docs\\ceremonies\\wiki\\Standups.md");
      var knowledgeModel = read("docs\\architecture\\knowledge-model.md");
      assertContains(text, "../../../docs/ceremonies/standup-template.md",
        "The skill should link directly to the template");
      assertContains(knowledgeModel, "../ceremonies/standup-template.md",
        "The knowledge model should link directly to the template");
      assertContains(knowledgeModel, "/wiki/Ceremonies",
        "The knowledge model should link to the public library");
      assertContains(ceremoniesIndex, "/wiki/Standups", "The library should link to Standups");
      assertContains(standupsIndex, "/wiki/Ceremonies", "Standups should link back to its library");
      assertContains(standupsIndex, "## Entries", "Standups should provide an entry section");
      var copyBlock = standupTemplate.split("```")[1];
      assert(/^markdown\r?\n# Standup [^\r\n]+\r?\n\r?\n## At a glance\r?\n/.test(copyBlock),
        "The copy-ready entry should open with its heading and At a glance");
      var templateTerms = ["**Scope**:", "**Snapshot**:", "**Changed**:",
        "**Open work and blockers**:", "**Suggested next step**:", "**Decision needed**:",
        "\n---", "/wiki/Standups", "-wiki-light.svg", "**<Role>**", "## Sources",
        "<source timestamp>"];
      var previousTemplateTerm = -1;
      for (var templateIndex = 0; templateIndex < templateTerms.length; templateIndex += 1) {
        var templateTerm = templateTerms[templateIndex];
        var templatePosition = copyBlock.indexOf(templateTerm);
        assert(templatePosition > previousTemplateTerm,
          "The copy-ready template should keep summary before supporting evidence (out of order or missing: "
          + templateTerm + ")");
        previousTemplateTerm = templatePosition;
      }
    }
    if (skills[index] === "diagram-authoring") {
      var diagramTerms = [
        "approved Mānava design",
        "Mermaid",
        "Visual system",
        "Process flow",
        "Architecture context",
        "Runtime interaction",
        "open questions",
        "does not authorize architecture",
        "Diagrams are communication and evidence artifacts"
      ];
      for (var diagramIndex = 0; diagramIndex < diagramTerms.length; diagramIndex += 1) {
        assertContains(text, diagramTerms[diagramIndex],
          "The diagram-authoring skill should preserve reusable diagram guidance");
      }
    }
  }

  karmaHeaderAlt = manifestRole(manifestText, "karma").headers.dark.alt;
  for (headerIndex = 0; headerIndex < commentHeaderSkills.length; headerIndex += 1) {
    headerText = read(".github\\skills\\" + commentHeaderSkills[headerIndex] + "\\SKILL.md");
    assert(headerText.indexOf("assets/headers/karma-github-dark.svg") >= 0,
      commentHeaderSkills[headerIndex] + " should use the wide Karma GitHub header");
    assert(headerText.indexOf(karmaHeaderAlt) >= 0,
      commentHeaderSkills[headerIndex] + " should use the exact Karma header alt text");
    assert(headerText.indexOf("assets/avatars/karma.png") < 0,
      commentHeaderSkills[headerIndex] + " must not use the square Karma avatar for comments");
    assert(headerText.indexOf("square avatar PNG is only a rendering fallback") >= 0,
      commentHeaderSkills[headerIndex] + " should define the square-avatar fallback");
  }

  karmaDocumentHeaderAlt = manifestRole(manifestText, "karma").headers.light.alt;
  for (headerIndex = 0; headerIndex < documentHeaderSkills.length; headerIndex += 1) {
    headerText = read(".github\\skills\\" + documentHeaderSkills[headerIndex] + "\\SKILL.md");
    assert(headerText.indexOf("assets/headers/karma-wiki-light.svg") >= 0,
      documentHeaderSkills[headerIndex] + " should use the light Karma document header");
    assert(headerText.indexOf(karmaDocumentHeaderAlt) >= 0,
      documentHeaderSkills[headerIndex] + " should use the exact Karma document alt text");
    assert(headerText.indexOf("assets/avatars/karma.png") < 0,
      documentHeaderSkills[headerIndex] + " must not use the square Karma avatar");
  }

  for (roleIndex = 0; roleIndex < roleFiles.length; roleIndex += 1) {
    role = roleFiles[roleIndex];
    roleText = read(".github\\agents\\" + role + ".agent.md");
    var manifestRoleData = manifestRole(manifestText, role);
    assertContains(roleText, "repository and Wiki documents",
      role + " should define document attribution");
    assertContains(roleText, "**" + manifestRoleData.label + "**",
      role + " should use its bold approved label");
    assertContains(roleText, manifestRoleData.headers.dark.asset,
      role + " should use its approved wide dark header asset");
    assertContains(roleText, 'alt="' + manifestRoleData.headers.dark.alt + '"',
      role + " should use the exact approved wide header alt text");
    assertContains(roleText, "role-attribution.md",
      role + " should link the canonical attribution guidance");
  }

  WScript.Echo("Copilot skill discovery and lifecycle guidance tests passed.");
} catch (error) {
  WScript.Echo("Copilot skill discovery and lifecycle guidance tests failed: " + error.message);
  WScript.Quit(1);
}
