var fso = new ActiveXObject("Scripting.FileSystemObject");
var repositoryRoot = fso.GetParentFolderName(fso.GetParentFolderName(WScript.ScriptFullName));

function readRaw(relativePath) {
  return fso.OpenTextFile(fso.BuildPath(repositoryRoot, relativePath), 1).ReadAll()
    .replace(/\r\n/g, "\n");
}

function read(relativePath) {
  return readRaw(relativePath).replace(/\s+/g, " ");
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function checkIssueTemplate(template, name, briefHeadings) {
  var frontmatter = template.match(/^---\n([\s\S]*?)\n---\n/);
  assert(frontmatter && frontmatter[1].indexOf("name: " + name + "\n") === 0,
    "Issue chooser should offer " + name);
  assert(/^labels: ""$/m.test(frontmatter[1]) && /^assignees: ""$/m.test(frontmatter[1]),
    name + " should not apply labels or assignments");
  var headings = template.match(/^## .+$/gm);
  assert(headings && headings[0] === "## Why this matters",
    name + " should open with why the issue matters");
  var previous = 0;
  for (var index = 0; index < briefHeadings.length; index += 1) {
    var position = -1;
    for (var headingIndex = previous + 1; headingIndex < headings.length; headingIndex += 1) {
      if (headings[headingIndex] === "## " + briefHeadings[index]) {
        position = headingIndex;
        break;
      }
    }
    assert(position > previous, name + " should put " + briefHeadings[index] + " in the brief, in order");
    previous = position;
  }
}

try {
  var processDoc = read("docs\\process\\change-impact-checklists.md");
  var issueTemplate = readRaw(".github\\ISSUE_TEMPLATE\\implementation.md");
  var researchTemplate = readRaw(".github\\ISSUE_TEMPLATE\\research.md");
  var pullRequestTemplate = read(".github\\pull_request_template.md");
  var readme = read("README.md");
  var agents = ["sutra", "dharma", "karma", "lekha", "raksha", "vidya"];
  var impactFields = ["Documentation", "Tests", "Provenance", "Security"];
  var i;
  var agentText;

  checkIssueTemplate(issueTemplate, "Make a change",
    ["Intended outcome", "Acceptance criteria", "Constraints and out of scope",
      "Change-impact decisions", "Planned validation and review routing", "Approval boundary"]);
  checkIssueTemplate(researchTemplate, "Research or decide",
    ["Question and scope", "Evidence to bring back", "Answer or decision needed", "Approval boundary"]);
  assert(researchTemplate.indexOf("## Change-impact decisions") === -1 &&
    researchTemplate.indexOf("do not authorize implementation") !== -1,
    "Research should not be treated as implementation-bearing work");

  assert(processDoc.indexOf("implementation-bearing Issues and pull requests") !== -1,
    "Process guidance should define the applicable lifecycle scope");
  assert(processDoc.indexOf("does not automatically invoke or monitor agents") !== -1,
    "Process guidance should preserve the automation limit");
  assert(processDoc.indexOf("not applicable") !== -1 &&
    processDoc.indexOf("unaffected") !== -1,
    "Process guidance should allow explicit non-applicability reasons");
  assert(processDoc.indexOf(".github/ISSUE_TEMPLATE/implementation.md") !== -1 &&
    processDoc.indexOf(".github/ISSUE_TEMPLATE/research.md") !== -1 &&
    processDoc.indexOf(".github/pull_request_template.md") !== -1,
    "Process guidance should link the exact templates");
  assert(processDoc.indexOf("not retroactively rewritten") !== -1,
    "The change-impact guidance should preserve existing records by default");
  assert(processDoc.indexOf("Dharma") !== -1 &&
    processDoc.indexOf("risk-based") !== -1 &&
    processDoc.indexOf("Mānava") !== -1,
    "Process guidance should define review routing and authority");

  for (i = 0; i < impactFields.length; i += 1) {
    assert(issueTemplate.indexOf("### " + impactFields[i]) !== -1,
      "Issue template should include the " + impactFields[i] + " decision");
    assert(pullRequestTemplate.indexOf("### " + impactFields[i]) !== -1,
      "Pull-request template should include the " + impactFields[i] + " record");
  }
  assert(issueTemplate.toLowerCase().indexOf("planned routing") !== -1 &&
    pullRequestTemplate.toLowerCase().indexOf("completed dharma review") !== -1,
    "Templates should distinguish planned and completed routing");
  assert(issueTemplate.indexOf("native `Todo`") !== -1 &&
    issueTemplate.indexOf("`@breierron` in a comment on this Issue") !== -1 &&
    issueTemplate.indexOf("no unresolved blocker") !== -1 &&
    issueTemplate.indexOf("Record the start on this Issue") !== -1 &&
    pullRequestTemplate.indexOf("final review or merge decision") !== -1,
    "Templates should preserve approval and merge authority");

  assert(readme.indexOf("docs/process/change-impact-checklists.md") !== -1 &&
    readme.indexOf(".github/ISSUE_TEMPLATE/implementation.md") !== -1 &&
    readme.indexOf(".github/ISSUE_TEMPLATE/research.md") !== -1 &&
    readme.indexOf(".github/pull_request_template.md") !== -1,
    "README should link the current change-impact process and templates");
  assert(readme.indexOf("assets/headers/karma-github-dark.svg") !== -1 &&
    readme.indexOf("wide dark") !== -1,
    "README should document the standard wide dark comment convention");
  assert(readme.indexOf("assets/headers/karma-github-dark.svg\" width=\"600\"") === -1,
    "README comment example should not use a fixed-width wide SVG header");

  for (i = 0; i < agents.length; i += 1) {
    agentText = read(".github\\agents\\" + agents[i] + ".agent.md");
    assert(agentText.indexOf("change-impact-checklists.md") !== -1,
      agents[i] + " guidance should link the change-impact process");
    assert(agentText.indexOf("assets/headers/" + agents[i] + "-github-dark.svg") !== -1,
      agents[i] + " guidance should use the wide dark comment convention");
    assert(agentText.indexOf("assets/headers/" + agents[i] + "-github-dark.svg\" width=\"600\"") === -1,
      agents[i] + " guidance should not prescribe the fragile wide SVG comment header");
  }

  WScript.Echo("Change-impact workflow and wide comment-image tests passed.");
} catch (error) {
  WScript.Echo("Change-impact workflow tests failed: " + error.message);
  WScript.Quit(1);
}
