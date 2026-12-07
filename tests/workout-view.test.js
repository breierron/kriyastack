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
  assert(viewSource.indexOf('var currentView = "table";') >= 0,
    "The workout view should start in table mode");
  assert(viewSource.indexOf('if (currentView !== "table")') >= 0,
    "Table pagination controls should not operate in calendar mode");
  assert(viewSource.indexOf('if (currentView !== "calendar")') >= 0,
    "Calendar navigation controls should not operate in table mode");
  assert(viewSource.indexOf('currentView = window.KriyaWorkoutCalendar.setViewMode') >= 0,
    "Switching views should update the active view state");

  WScript.Echo("Workout view boundary tests passed.");
} catch (error) {
  WScript.Echo("Workout view boundary tests failed: " + error.message);
  WScript.Quit(1);
}
