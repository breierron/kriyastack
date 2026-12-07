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
  var commonFiles = [
    "README.md",
    ".github\\skills\\github-issue-lifecycle\\SKILL.md",
    ".github\\skills\\github-pull-request-lifecycle\\SKILL.md",
    ".github\\agents\\karma.agent.md",
    ".github\\agents\\sutra.agent.md",
    ".github\\agents\\dharma.agent.md"
  ];
  var requiredText = [
    "Initial Security Review",
    "localStorage",
    "GCP snapshot integrity",
    "ADC permissions",
    "addressed",
    "deferred",
    "unaffected",
    "runtime",
    "IAM",
    "credential",
    "cryptograph",
    "approved"
  ];
  var index;
  var text;

  for (index = 0; index < commonFiles.length; index += 1) {
    text = read(commonFiles[index]);
    for (var requiredIndex = 0; requiredIndex < requiredText.length; requiredIndex += 1) {
      assertContains(text, requiredText[requiredIndex],
        commonFiles[index] + " should preserve the security guidance contract");
    }
    assert(text.indexOf("Securtity-Review") >= 0,
      commonFiles[index] + " should preserve the existing Wiki target spelling in its URL");
  }

  text = read("README.md");
  assertContains(text, "three medium-severity findings",
    "README should summarize the three findings");
  assertContains(text, "This guidance does not authorize changes",
    "README should exclude remediation and infrastructure changes");

  WScript.Echo("Security guidance contract tests passed.");
} catch (error) {
  WScript.Echo("Security guidance contract tests failed: " + error.message);
  WScript.Quit(1);
}
