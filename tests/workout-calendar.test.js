var fso = new ActiveXObject("Scripting.FileSystemObject");
var repositoryRoot = fso.GetParentFolderName(fso.GetParentFolderName(WScript.ScriptFullName));
var calendarSource = fso.OpenTextFile(
  fso.BuildPath(repositoryRoot, "workout-calendar.js"), 1
).ReadAll();
var appSource = fso.OpenTextFile(
  fso.BuildPath(repositoryRoot, "app.js"), 1
).ReadAll();
var window = this;

function assertEqual(actual, expected, message) {
  if (actual !== expected) {
    throw new Error(message + " (expected " + expected + ", got " + actual + ")");
  }
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

try {
  new Function(appSource);
  eval(calendarSource);
  var calendar = window.KriyaWorkoutCalendar;

  assertEqual(calendar.dateKey("2026-02-28"), "2026-02-28", "A valid date-only value should be retained");
  assertEqual(calendar.dateKey("2026-02-30"), null, "Impossible dates should not be normalized");
  assertEqual(calendar.dateKey("2026-2-03"), null, "Date-only values must use a stable padded format");
  assertEqual(calendar.dateKey("2026-03-03T07:10:00Z"), null, "Timestamp values should not be treated as manual date-only values");

  var legacyPlanned = { id: "p1", title: "Older plan", extraPlanField: "preserved" };
  var legacyCompleted = { id: "c1", title: "Older completion", extraCompletionField: 17 };
  var planned = { id: "p2", title: "Long run", plannedDate: "2026-02-28", custom: true };
  var completed = {
    id: "c2",
    title: "Completed long run",
    actualWorkoutDate: "2026-03-01",
    plannedDate: "2026-02-28",
    plannedActivityId: "p2",
    plannedActivityTitle: "Long run",
    extraField: "keep me"
  };
  var imported = {
    id: "strava-100",
    title: "Imported run",
    stravaActivityId: "100",
    activityDate: "2026-03-03 07:10:00",
    distanceKilometers: "5.2",
    movingTime: "1800",
    importedExtra: "untouched"
  };
  var importedTextDate = {
    id: "strava-101",
    title: "Text-dated run",
    stravaActivityId: "101",
    activityDate: "Nov 19, 2026, 1:33:32 PM",
    movingTime: "1932",
    sourceExtra: "preserved"
  };
  var importedIsoDate = {
    id: "strava-102",
    title: "ISO-dated run",
    stravaActivityId: "102",
    activityDate: "2026-11-20",
    distanceKilometers: "8.4"
  };
  var stateWithExtras = {
    planned: [legacyPlanned, planned],
    completed: [legacyCompleted, completed, imported, importedTextDate, importedIsoDate],
    topLevelExtra: "also preserved"
  };
  var normalized = calendar.normalizeState(stateWithExtras);
  assert(normalized === stateWithExtras, "Existing records and unknown top-level fields should be kept without rewriting");
  assertEqual(normalized.topLevelExtra, "also preserved", "Unknown state fields should be preserved");

  var entries = calendar.collectWorkouts(normalized);
  assertEqual(entries.length, 7, "All planned and completed records should be included");
  assertEqual(entries[0].dateKey, null, "Legacy planned workouts should remain undated");
  assertEqual(entries[1].dateKey, "2026-02-28", "Planned workouts should use plannedDate");
  assertEqual(entries[2].dateKey, null, "Legacy completions should remain undated");
  assertEqual(entries[3].dateKey, "2026-03-01", "Completed workouts should use actualWorkoutDate");
  assertEqual(entries[4].dateKey, "2026-03-03", "Imported date-only prefixes should be placed on their calendar day");
  assertEqual(entries[5].dateKey, "2026-11-19", "Documented Strava text dates should map to their local date without timezone conversion");
  assertEqual(entries[6].dateKey, "2026-11-20", "ISO date-only imports should map directly to their date");
  assert(entries[3].record === completed, "Completed records should remain the original objects");
  assert(entries[4].record === imported, "Imported records should remain the original objects");
  assert(entries[5].record === importedTextDate, "Text-dated Strava records should remain the original objects");
  assert(entries[6].record === importedIsoDate, "ISO-dated Strava records should remain the original objects");
  assertEqual(completed.plannedDate, "2026-02-28", "Recording an actual date must not overwrite the planned date");
  assertEqual(imported.activityDate, "2026-03-03 07:10:00", "Imported Strava date text must remain unchanged");
  assertEqual(imported.distanceKilometers, "5.2", "Imported metrics must remain available");
  assertEqual(imported.importedExtra, "untouched", "Unknown imported fields must remain available");
  assertEqual(importedTextDate.activityDate, "Nov 19, 2026, 1:33:32 PM", "Text-form Strava date text must remain unchanged");
  assertEqual(importedTextDate.movingTime, "1932", "Text-dated Strava metrics must remain available");
  assertEqual(importedTextDate.sourceExtra, "preserved", "Unknown text-dated Strava fields must remain available");
  assertEqual(importedIsoDate.activityDate, "2026-11-20", "ISO Strava date text must remain unchanged");
  assertEqual(calendar.importedDateKey({ stravaActivityId: "101", activityDate: "March 3, 2026" }),
    null, "Unrecognized imported date formats must remain unscheduled rather than guessed");
  assertEqual(calendar.importedDateKey({ stravaActivityId: "103", activityDate: "Nov 31, 2026, 1:33:32 PM" }),
    null, "Impossible Strava text dates must remain unscheduled");
  assertEqual(calendar.importedDateKey({ stravaActivityId: "104", activityDate: "2026-11-20T25:33:32Z" }),
    null, "Malformed ISO timestamps must remain unscheduled");

  var february = calendar.monthDays(2026, 1);
  assertEqual(february.length, 42, "A month grid should expose six complete weeks");
  assertEqual(february[0].dateKey, "2026-02-01", "The grid should begin on the Sunday of its first week");
  assertEqual(february[0].inMonth, true, "Dates in the shown month should be identified");
  assertEqual(february[41].dateKey, "2026-03-14", "The grid should include the complete final week");
  assertEqual(calendar.moveDate("2026-03-01", "ArrowLeft"), "2026-02-28", "Left arrow should move one date earlier");
  assertEqual(calendar.moveDate("2026-03-01", "ArrowDown"), "2026-03-08", "Down arrow should move one week later");
  assertEqual(calendar.moveDate("2026-03-04", "Home"), "2026-03-01", "Home should move to the week's first day");
  assertEqual(calendar.moveDate("2026-03-04", "End"), "2026-03-07", "End should move to the week's last day");
  assertEqual(calendar.moveDate("2026-01-31", "PageDown"), "2026-02-28", "Month navigation should clamp to a valid date");

  var tableView = { hidden: false };
  var calendarView = { hidden: true };
  var tableButton = { attributes: {}, setAttribute: function (name, value) { this.attributes[name] = value; } };
  var calendarButton = { attributes: {}, setAttribute: function (name, value) { this.attributes[name] = value; } };
  assertEqual(calendar.setViewMode("calendar", tableView, calendarView, tableButton, calendarButton),
    "calendar", "The calendar view should activate");
  assertEqual(tableView.hidden, true, "Activating the calendar should hide the table");
  assertEqual(calendarView.hidden, false, "Activating the calendar should show the calendar");
  assertEqual(calendarButton.attributes["aria-pressed"], "true", "The active calendar control should be announced");
  assertEqual(calendar.setViewMode("table", tableView, calendarView, tableButton, calendarButton),
    "table", "The table view should activate");
  assertEqual(tableView.hidden, false, "Activating the table should show the table");
  assertEqual(calendarView.hidden, true, "Activating the table should hide the calendar");
  assertEqual(tableButton.attributes["aria-pressed"], "true", "The active table control should be announced");

  WScript.Echo("Workout calendar date, compatibility, keyboard, and view tests passed.");
} catch (error) {
  WScript.Echo("Workout calendar tests failed: " + error.message);
  WScript.Quit(1);
}
