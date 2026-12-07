var fso = new ActiveXObject("Scripting.FileSystemObject");
var repositoryRoot = fso.GetParentFolderName(fso.GetParentFolderName(WScript.ScriptFullName));

function read(relativePath) {
  return fso.OpenTextFile(fso.BuildPath(repositoryRoot, relativePath), 1).ReadAll();
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

try {
  var manifest = new Function("return (" + read("assets\\avatars\\manifest.json") + ");")();
  var adopted = ["raksha", "lekha"];
  var deferred = ["darpan", "niti", "manan"];
  var requiredSections = [
    "### Inputs",
    "### Tools",
    "### Outputs",
    "### Stopping conditions",
    "### Evaluation evidence"
  ];
  var i;
  var j;
  var text;

  for (i = 0; i < adopted.length; i += 1) {
    text = read(".github\\agents\\" + adopted[i] + ".agent.md");
    assert(manifest.roles[adopted[i]], adopted[i] + " should be in the avatar manifest");
    assert(text.indexOf("bounded candidate-agent experiment") !== -1,
      adopted[i] + " should identify the bounded experiment");
    assert(text.indexOf("formal GitHub reviews") !== -1 &&
      text.indexOf("merge") !== -1,
      adopted[i] + " should preserve formal-review and merge limits");
    assert(text.indexOf("Ron remains the human owner") !== -1,
      adopted[i] + " should preserve Ron's authority");
    for (j = 0; j < requiredSections.length; j += 1) {
      assert(text.indexOf(requiredSections[j]) !== -1,
        adopted[i] + " should define " + requiredSections[j]);
    }
    assert(text.indexOf("target revision") !== -1 &&
      text.indexOf("commands actually run") !== -1,
      adopted[i] + " should require reproducible evaluation evidence");
    assert(text.indexOf("Stop") !== -1 &&
      text.indexOf("deferred candidates") !== -1,
      adopted[i] + " should define bounded stopping conditions");
  }

  for (i = 0; i < deferred.length; i += 1) {
    assert(!manifest.roles[deferred[i]],
      deferred[i] + " should remain absent from the adopted manifest");
    assert(!fso.FileExists(fso.BuildPath(repositoryRoot,
      ".github\\agents\\" + deferred[i] + ".agent.md")),
      deferred[i] + " should remain without agent guidance");
  }

  WScript.Echo("Candidate-agent scope and authority tests passed.");
} catch (error) {
  WScript.Echo("Candidate-agent scope and authority tests failed: " + error.message);
  WScript.Quit(1);
}
