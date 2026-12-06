var fso = new ActiveXObject("Scripting.FileSystemObject");
var repositoryRoot = fso.GetParentFolderName(fso.GetParentFolderName(WScript.ScriptFullName));
var viewSource = fso.OpenTextFile(
  fso.BuildPath(repositoryRoot, "workout-view.js"), 1
).ReadAll();
var appSource = fso.OpenTextFile(
  fso.BuildPath(repositoryRoot, "app.js"), 1
).ReadAll();

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

try {
  new Function(viewSource);
  new Function(appSource);
  assert(viewSource.indexOf("paginateWorkouts") >= 0,
    "The workout view should own table pagination");
  assert(viewSource.indexOf("moveDate") >= 0,
    "The workout view should own calendar keyboard behavior");
  assert(viewSource.indexOf("unscheduled-workout-list") >= 0,
    "The workout view should own unscheduled workout rendering");
  assert(viewSource.indexOf("completedActivityText") >= 0,
    "The workout view should own presentation text formatting");
  assert(appSource.indexOf("KriyaWorkoutView.create") >= 0,
    "The app should create the workout presentation view");
  assert(appSource.indexOf("paginateWorkouts") < 0 &&
    appSource.indexOf("moveDate") < 0 &&
    appSource.indexOf("workout-table-body") < 0,
    "The app should not own workout presentation details");

  WScript.Echo("Workout view boundary tests passed.");
} catch (error) {
  WScript.Echo("Workout view boundary tests failed: " + error.message);
  WScript.Quit(1);
}
