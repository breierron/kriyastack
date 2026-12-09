var fso = new ActiveXObject("Scripting.FileSystemObject");
var repositoryRoot = fso.GetParentFolderName(fso.GetParentFolderName(WScript.ScriptFullName));

function read(relativePath) {
  return fso.OpenTextFile(fso.BuildPath(repositoryRoot, relativePath), 1)
    .ReadAll()
    .replace(/\s+/g, " ");
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

try {
  var processDoc = read("docs\\process\\change-impact-checklists.md");
  var issueTemplate = read(".github\\ISSUE_TEMPLATE\\implementation.md");
  var pullRequestTemplate = read(".github\\pull_request_template.md");
  var readme = read("README.md");
  var agents = ["sutra", "dharma", "karma", "lekha", "raksha", "vidya"];
  var impactFields = ["Documentation", "Tests", "Provenance", "Security"];
  var i;
  var agentText;

  assert(processDoc.indexOf("implementation-bearing Issues and pull requests") !== -1,
    "Process guidance should define the applicable lifecycle scope");
  assert(processDoc.indexOf("does not automatically invoke or monitor agents") !== -1,
    "Process guidance should preserve the automation limit");
  assert(processDoc.indexOf("not applicable") !== -1 &&
    processDoc.indexOf("unaffected") !== -1,
    "Process guidance should allow explicit non-applicability reasons");
  assert(processDoc.indexOf(".github/ISSUE_TEMPLATE/implementation.md") !== -1 &&
    processDoc.indexOf(".github/pull_request_template.md") !== -1,
    "Process guidance should link the exact templates");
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
  assert(issueTemplate.indexOf("@breierron") !== -1 &&
    pullRequestTemplate.indexOf("final review or merge decision") !== -1,
    "Templates should preserve approval and merge authority");

  assert(readme.indexOf("docs/process/change-impact-checklists.md") !== -1 &&
    readme.indexOf(".github/ISSUE_TEMPLATE/implementation.md") !== -1 &&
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
