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
  var skills = [
    "github-issue-lifecycle",
    "github-pull-request-lifecycle"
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

  for (index = 0; index < skills.length; index += 1) {
    text = read(".github\\skills\\" + skills[index] + "\\SKILL.md");
    assert(text.indexOf("---") === 0, skills[index] + " should have frontmatter");
    assertContains(text, "name: " + skills[index], skills[index] + " should declare its name");
    assertContains(text, "description:", skills[index] + " should declare a description");
    for (var requiredIndex = 0; requiredIndex < requiredText.length; requiredIndex += 1) {
      assertContains(text, requiredText[requiredIndex],
        skills[index] + " should preserve lifecycle guidance");
    }
    assert(text.indexOf("automatic monitoring") < 0,
      skills[index] + " should not imply automatic monitoring");
    if (skills[index] === "github-pull-request-lifecycle") {
      assertContains(text, "three",
        "The pull-request skill should document the review-cycle limit");
    }
    assert(text.indexOf("skill invocation authorizes") >= 0 ||
      text.indexOf("skill does not create") >= 0,
      skills[index] + " should not create an authority layer");
  }

  WScript.Echo("Copilot skill discovery and lifecycle guidance tests passed.");
} catch (error) {
  WScript.Echo("Copilot skill discovery and lifecycle guidance tests failed: " + error.message);
  WScript.Quit(1);
}
