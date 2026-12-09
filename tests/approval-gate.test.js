var fso = new ActiveXObject("Scripting.FileSystemObject");
var repositoryRoot = fso.GetParentFolderName(fso.GetParentFolderName(WScript.ScriptFullName));

function readText(relativePath) {
  return fso.OpenTextFile(fso.BuildPath(repositoryRoot, relativePath), 1)
    .ReadAll()
    .replace(/\s+/g, " ");
}

function assertContains(text, expected, message) {
  if (text.indexOf(expected) < 0) {
    throw new Error(message + " (missing: " + expected + ")");
  }
}

try {
  var readme = readText("README.md");
  var agents = ["sutra", "dharma", "karma", "vidya", "raksha", "lekha"];
  var requiredGateDetails = [
    "same relevant",
    "Mānava",
    "@breierron",
    "clearly approv",
    "acceptance criteria",
    "Assignment, labels",
    "approval in another conversation",
    "silence",
    "materially change",
    "approval of the revised scope",
    "future agent instructions",
    "merge authority"
  ];
  var i;
  var j;
  var agentText;

  assertContains(
    readme,
    "Research, recommendations, and refinement are not execution authorization",
    "The README should distinguish pre-approval refinement from execution"
  );
  assertContains(
    readme,
    "Before approval, agents may research, propose options, refine the Issue",
    "Pre-approval research and issue refinement should be allowed"
  );
  for (j = 0; j < requiredGateDetails.length; j += 1) {
    assertContains(
      readme,
      requiredGateDetails[j],
      "The README should define the shared gate"
    );
  }

  for (i = 0; i < agents.length; i += 1) {
    agentText = readText(".github\\agents\\" + agents[i] + ".agent.md");
    assertContains(agentText, "Issue approval gate", agents[i] + " should document the gate");
    assertContains(
      agentText,
      "Research, recommendations, and Issue refinement may happen before approval",
      agents[i] + " should distinguish advisory/refinement work from execution"
    );
    for (j = 0; j < requiredGateDetails.length; j += 1) {
      assertContains(
        agentText,
        requiredGateDetails[j],
        agents[i] + " should document gate verification and limits"
      );
    }
  }

  WScript.Echo("Issue approval gate tests passed.");
} catch (error) {
  WScript.Echo("Issue approval gate tests failed: " + error.message);
  WScript.Quit(1);
}
