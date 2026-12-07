var fso = new ActiveXObject("Scripting.FileSystemObject");
var repositoryRoot = fso.GetParentFolderName(fso.GetParentFolderName(WScript.ScriptFullName));

function read(name) {
  return fso.OpenTextFile(fso.BuildPath(repositoryRoot, name), 1).ReadAll();
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

try {
  var html = read("index.html");
  var app = read("app.js");
  var service = read("workout-service.js");
  var view = read("workout-view.js");

  var pages = ["plan", "record", "workouts", "import"];
  for (var index = 0; index < pages.length; index += 1) {
    var page = pages[index];
    assert(html.indexOf('id="' + page + '"') >= 0,
      "Navigation page is present: " + page);
    assert(html.indexOf('data-page-link="' + page + '"') >= 0,
      "Navigation link is present: " + page);
  }
  assert(html.indexOf('data-page') >= 0 && app.indexOf("aria-hidden") >= 0,
    "Inactive pages are hidden accessibly");
  assert(html.indexOf('id="edit-workout-form"') >= 0 &&
    app.indexOf("service.update") >= 0, "Edit workflow is wired to the service");
  assert(html.indexOf('id="delete-all-test-data"') >= 0 &&
    app.indexOf("deleteAllTestData") >= 0, "Delete-all action is distinct");
  assert(app.indexOf("window.confirm") >= 0 &&
    app.indexOf("Delete this workout?") >= 0, "Single deletion requires confirmation");
  assert(service.indexOf("update:") >= 0 && service.indexOf("remove:") >= 0,
    "CRUD operations remain behind the workout service boundary");
  assert(view.indexOf("data-workout-kind") >= 0 &&
    view.indexOf("data-workout-id") >= 0, "Workout actions identify stable records");

  WScript.Echo("Frontend navigation and CRUD tests passed.");
} catch (error) {
  WScript.Echo("Frontend navigation and CRUD tests failed: " + error.message);
  WScript.Quit(1);
}
