var fso = new ActiveXObject("Scripting.FileSystemObject");
var repositoryRoot = fso.GetParentFolderName(fso.GetParentFolderName(WScript.ScriptFullName));

function readRepositoryFile(relativePath) {
  return fso.OpenTextFile(fso.BuildPath(repositoryRoot, relativePath), 1).ReadAll();
}

function assertContains(text, expected, message) {
  if (text.indexOf(expected) < 0) {
    throw new Error(message + " (missing: " + expected + ")");
  }
}

try {
  var readme = readRepositoryFile("README.md");
  var agent = readRepositoryFile(".github\\agents\\vidya.agent.md");
  var sutra = readRepositoryFile(".github\\agents\\sutra.agent.md");
  var dharma = readRepositoryFile(".github\\agents\\dharma.agent.md");
  var karma = readRepositoryFile(".github\\agents\\karma.agent.md");

  assertContains(readme, "### Vidya",
    "The README role block should name Vidya");
  assertContains(readme, '<img src="assets/headers/vidya-github-dark.svg" width="320" alt="VIDYA विद्या — Vidyā. Dictionary gloss: knowledge, learning, science. A dark GitHub and comment header using the Vidya role icon; project metaphor: a lens and open book for evidence-based learning.">',
    "The README role block should show Vidya's wide header with its exact alt text");
  assertContains(readme, "assets/avatars/{manava,sutra,dharma,karma,vidya}.png",
    "The README asset list should include Vidya");
  assertContains(agent, "wide dark GitHub/comment header and its exact manifest accessible metadata",
    "Vidya's GitHub comment guidance should use its manifest header and alt text");
  assertContains(agent, "name: Vidya", "The agent should use the recommended display name");
  assertContains(agent, "target: github-copilot", "The agent should target the Copilot host");
  assertContains(
    agent,
    'tools: ["read", "search", "web"]',
    "Research tools should be available without edit or execute tools"
  );
  assertContains(
    agent,
    "include-custom-instructions: true",
    "Delegated research should receive repository custom instructions"
  );

  assertContains(
    agent,
    "product, release, API, or configuration version",
    "Research should identify version context"
  );
  assertContains(agent, "source title and URL", "Citations should identify their source");
  assertContains(agent, "section or heading", "Citations should include source sections when available");
  assertContains(agent, "access date when", "Citations should include access dates when available");
  assertContains(
    agent,
    "interpretation or recommendations",
    "Reports should distinguish facts from interpretation"
  );
  assertContains(agent, "source-backed facts", "Reports should distinguish evidence from analysis");
  assertContains(agent, "Reassess corrections", "The agent should reassess credible corrections");
  assertContains(agent, "Do not implement code", "The role should remain advisory and non-implementing");
  assertContains(agent, "model training", "Learning should not mean model training");
  assertContains(agent, "durable memory", "The role should not assume durable memory");
  assertContains(
    agent,
    "exact draft",
    "Wiki publication should require approval of the exact draft"
  );
  assertContains(
    agent,
    "publication must be done manually",
    "Unavailable Wiki publishing should be disclosed"
  );

  assertContains(sutra, "Copilot orchestrator to delegate", "Sutra should document explicit orchestrated delegation");
  assertContains(sutra, "automatic Issue/comment triggers", "Sutra should disclaim automatic comment triggers");
  assertContains(sutra, "`/agent`", "Sutra should document direct selection fallback");
  assertContains(sutra, "copilot --agent vidya", "Sutra should document CLI selection fallback");
  assertContains(sutra, "restart Copilot", "Sutra should document CLI agent reload");
  assertContains(dharma, "`/agent`", "Dharma should document direct selection fallback");
  assertContains(dharma, "copilot --agent vidya", "Dharma should document CLI selection fallback");
  assertContains(
    dharma,
    "Copilot orchestrator to delegate",
    "Dharma should document explicit orchestrated delegation"
  );
  assertContains(dharma, "assess the cited evidence", "Dharma should assess Vidya's evidence");
  assertContains(dharma, "independently", "Dharma should retain independent review");
  assertContains(karma, "`/agent`", "Karma should document direct selection fallback");
  assertContains(karma, "copilot --agent vidya", "Karma should document CLI selection fallback");
  assertContains(
    karma,
    "Copilot orchestrator explicitly",
    "Karma should document explicit orchestrated delegation"
  );
  assertContains(
    karma,
    "Treat Vidya's answer as evidence, not authority",
    "Karma should retain decision boundaries"
  );

  assertContains(agent, "do not edit or publish Wiki content", "Vidya should not claim a Wiki publishing capability");
  var roleGuidance = [sutra, dharma, karma];
  for (var roleIndex = 0; roleIndex < roleGuidance.length; roleIndex += 1) {
    assertContains(
      roleGuidance[roleIndex],
      "direct inter-agent messaging",
      "Role guidance should not assume direct inter-agent messaging"
    );
    assertContains(
      roleGuidance[roleIndex],
      "automatic Issue/comment triggers",
      "Role guidance should not promise automatic Issue/comment triggers"
    );
  }
  WScript.Echo("Vidya agent configuration and guidance tests passed.");
} catch (error) {
  WScript.Echo("Vidya agent configuration and guidance tests failed: " + error.message);
  WScript.Quit(1);
}
