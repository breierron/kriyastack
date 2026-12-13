var fso = new ActiveXObject("Scripting.FileSystemObject");
var repositoryRoot = fso.GetParentFolderName(fso.GetParentFolderName(WScript.ScriptFullName));

function read(relativePath) {
  return fso.OpenTextFile(fso.BuildPath(repositoryRoot, relativePath), 1).ReadAll()
    .replace(/\s+/g, " ");
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function assertContains(text, expected, message) {
  assert(text.indexOf(expected) >= 0, message + " (missing: " + expected + ")");
}

try {
  var workflowFiles = [
    "README.md",
    ".github\\skills\\github-issue-lifecycle\\SKILL.md",
    ".github\\skills\\github-pull-request-lifecycle\\SKILL.md",
    ".github\\agents\\karma.agent.md",
    ".github\\agents\\sutra.agent.md",
    ".github\\agents\\dharma.agent.md"
  ];
  var activeFiles = workflowFiles.concat([
    ".github\\ISSUE_TEMPLATE\\implementation.md",
    ".github\\pull_request_template.md",
    "docs\\architecture\\agentic-workflow-boundaries.md",
    "docs\\architecture\\current-stack-and-sandbox-boundary.md",
    "docs\\architecture\\knowledge-model.md",
    "docs\\process\\architecture-to-issues.md",
    "docs\\process\\change-impact-checklists.md",
    "docs\\process\\cost-aware-workflows.md",
    "docs\\process\\feedback-loops.md",
    "docs\\process\\github-copilot.md"
  ]);
  var requiredText = [
    "browser storage",
    "GCP snapshot integrity",
    "ADC/runtime permissions",
    "addressed",
    "deferred",
    "unaffected",
    "IAM",
    "credential",
    "cryptograph",
    "approved"
  ];
  var index;
  var text;

  for (index = 0; index < workflowFiles.length; index += 1) {
    text = read(workflowFiles[index]);
    for (var requiredIndex = 0; requiredIndex < requiredText.length; requiredIndex += 1) {
      assertContains(text.toLowerCase(), requiredText[requiredIndex].toLowerCase(),
        workflowFiles[index] + " should preserve the security guidance contract");
    }
    if (workflowFiles[index] !== "README.md") {
      assertContains(text, "README.md#security-boundaries-for-future-work",
        workflowFiles[index] + " should point to the current security checks");
    }
  }

  for (index = 0; index < activeFiles.length; index += 1) {
    text = read(activeFiles[index]);
    assert(!/50-Kriya-Stack-Security|51-Kriya-Stack-Security|Initial Security Review|Strava|workout/i.test(text),
      activeFiles[index] + " should not point to deleted Wiki pages or use retired app findings as guidance");
  }

  text = read("README.md");
  assertContains(text, "in `localStorage`, and how is it protected?",
    "README should ask how sensitive browser data is protected");
  assertContains(text, "authenticated independently of the snapshot",
    "README should check independent authentication of snapshot integrity metadata");
  assertContains(text, "Application Default Credentials (ADC), and what limits them?",
    "README should check the runtime identity and its permission limits");
  assertContains(text, "This guidance does not authorize changes",
    "README should exclude remediation and infrastructure changes");

  WScript.Echo("Security guidance contract tests passed.");
} catch (error) {
  WScript.Echo("Security guidance contract tests failed: " + error.message);
  WScript.Quit(1);
}
