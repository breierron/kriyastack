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

  var nativeGateDetails = [
    "native GitHub Issue Status",
    "Read the native `status` in GitHub or its API, not Open/Closed state, labels, or a Projects field",
    "`Backlog`, absent status, and unverifiable status do not qualify",
    "Native status is not approval",
    "No unresolved blocker remains",
    "Record the start on the Issue after verifying all three checks",
    "only when the original approval and recorded start are verifiable and no unresolved blocker remains",
    "verify native `Todo` again, obtain explicit same-Issue approval of the revised scope, and verify no unresolved blocker"
  ];
  for (j = 0; j < nativeGateDetails.length; j += 1) {
    assertContains(readme, nativeGateDetails[j], "The README should preserve the native start and continuation gate");
  }

  var flow = readText("docs\\process\\feedback-loops.md");
  var flowExamples = [
    "Open `Backlog`, no native status, or native status cannot be verified | No implementation start. Read-only research",
    "Open `Todo` with no explicit approval of the current scope on that Issue | Do not start",
    "Open `Todo` with current same-Issue approval but an unresolved blocker | Do not start",
    "Open `Todo` with current same-Issue approval and no unresolved blocker | Start and record the start",
    "GitHub can move `Todo` to `In progress`; the draft does not signal review",
    "linked draft with actual changes becomes review-ready | GitHub can move `In progress` to `In review`",
    "Last linked review-ready PR closes unmerged | Leave the Issue open in `In progress`",
    "Same-scope PR fix after a verifiable approval and start, no unresolved blocker | Continue without returning to `Todo`",
    "Material scope change, even on an already-started Issue | Stop changed work until native `Todo`, explicit same-Issue approval of the revised scope, and no unresolved blocker are verified anew"
  ];
  for (j = 0; j < flowExamples.length; j += 1) {
    assertContains(flow, flowExamples[j], "The flow should document the expected decision or transition");
  }

  for (i = 0; i < agents.length; i += 1) {
    agentText = readText(".github\\agents\\" + agents[i] + ".agent.md");
    assertContains(agentText, "Issue approval gate", agents[i] + " should document the gate");
    assertContains(agentText, "../../README.md#issue-approval-gate", agents[i] + " should link the shared gate");
    assertContains(agentText, "native `Todo`", agents[i] + " should require native Todo at start");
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
