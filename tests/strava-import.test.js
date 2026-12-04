var fso = new ActiveXObject("Scripting.FileSystemObject");
var repositoryRoot = fso.GetParentFolderName(fso.GetParentFolderName(WScript.ScriptFullName));
var importSource = fso.OpenTextFile(fso.BuildPath(repositoryRoot, "strava-import.js"), 1).ReadAll();
var appSource = fso.OpenTextFile(fso.BuildPath(repositoryRoot, "app.js"), 1).ReadAll();
var window = this;

function assertEqual(actual, expected, message) {
  if (actual !== expected) {
    throw new Error(message + " (expected " + expected + ", got " + actual + ")");
  }
}

function assertThrows(action, message) {
  var threw = false;
  try {
    action();
  } catch (error) {
    threw = true;
  }
  if (!threw) {
    throw new Error(message);
  }
}

try {
  new Function(appSource);
  eval(importSource);

  var csv = "\uFEFFActivity ID,Activity Date,Activity Name,Activity Type,Activity Description,Distance,Distance,Moving Time,Elapsed Time,Elapsed Time,Average Heart Rate,Max Heart Rate,Max Heart Rate,Calories,Average Grade Adjusted Pace\r\n" +
    '101,2026-01-02,"Easy, ""steady"" run",Run,"first line' + "\r\n" +
    'second line",5.2,5200,1800,1860,1861,145,170,171,350,5.45\r\n' +
    "102,2026-01-03,Park hike,Hike,,2.1,2100,2400,2460,2460,120,150,150,200,\r\n" +
    "101,2026-01-02,Duplicate run,Run,,5.2,5200,1800,1860,1860,145,170,170,350,5.45\r\n" +
    "103,2026-01-04,Trail run,Trail Run,, ,3100,1500,1560,1560,155,175,175,300,\r\n";

  var result = window.StravaCsvImport.importActivities(csv, []);
  assertEqual(result.activities.length, 2, "Only unique run activities should be imported");
  assertEqual(result.skippedNonRuns, 1, "Non-run activities should be skipped");
  assertEqual(result.skippedDuplicates, 1, "Duplicate IDs in one CSV should be skipped");
  assertEqual(result.activities[0].title, 'Easy, "steady" run', "Quoted CSV values should be decoded");
  assertEqual(result.activities[0].distanceKilometers, "5.2", "The first distance column should be retained in kilometers");
  assertEqual(result.activities[0].distanceMeters, "5200", "The second distance column should be retained in meters");
  assertEqual(result.activities[0].elapsedTime, "1860", "Duplicate elapsed-time columns should be handled");
  assertEqual(result.activities[0].maxHeartRate, "170", "Duplicate max-heart-rate columns should be handled");
  assertEqual(result.activities[0].averageHeartRate, "145", "Average heart rate should be retained");
  assertEqual(result.activities[0].calories, "350", "Calories should be retained");
  assertEqual(result.activities[0].pace, "5.45", "Pace should be retained as exported");
  assertEqual(result.activities[1].distanceKilometers, "", "An empty first distance column should remain empty");
  assertEqual(result.activities[1].distanceMeters, "3100", "The second distance column should be retained when present");

  var existingActivities = [
    { id: "manual-1", title: "Manual activity" },
    { id: "strava-103", stravaActivityId: "103", title: "Previously imported run" }
  ];
  var withExisting = window.StravaCsvImport.importActivities(csv, existingActivities);
  assertEqual(withExisting.activities.length, 1, "Previously imported Strava IDs should not be re-added");
  assertEqual(withExisting.activities[0].stravaActivityId, "101", "New runs should retain the source activity ID");
  assertEqual(withExisting.skippedDuplicates, 2, "Existing and repeated IDs should be counted as duplicates");
  assertEqual(existingActivities.length, 2, "Existing activities should not be modified");
  assertEqual(existingActivities[0].title, "Manual activity", "Manual activities should be preserved");

  var singleDistance = window.StravaCsvImport.importActivities(
    "Activity ID,Start Time,Activity Name,Type,Distance\n104,2026-01-05,Track run,Run,4.2\n",
    []
  );
  assertEqual(singleDistance.activities[0].distance, "4.2", "A single distance column should retain its exported units");
  assertEqual(singleDistance.activities[0].distanceKilometers, "", "Unknown distance units should not be labeled as kilometers");

  assertThrows(function () {
    window.StravaCsvImport.importActivities("Activity Date,Activity Name,Activity Type\n2026-01-01,Run,Run\n", []);
  }, "A missing activity ID column should fail");
  assertThrows(function () {
    window.StravaCsvImport.importActivities('Activity ID,Activity Date,Activity Name,Activity Type\n101,2026-01-01,"Run,Run\n', []);
  }, "An unclosed CSV quote should fail");

  if (WScript.Arguments.length > 0) {
    var samplePath = WScript.Arguments.Item(0);
    var sampleText = fso.OpenTextFile(samplePath, 1).ReadAll();
    var headerOffset = sampleText.indexOf("Activity ID,Activity Date");
    if (headerOffset < 0) {
      throw new Error("The supplied sample does not contain a Strava activities header.");
    }

    var sampleResult = window.StravaCsvImport.importActivities(sampleText.substring(headerOffset), []);
    if (sampleResult.activities.length === 0) {
      throw new Error("The supplied sample did not contain any importable runs.");
    }
    for (var sampleIndex = 0; sampleIndex < sampleResult.activities.length; sampleIndex += 1) {
      if (!sampleResult.activities[sampleIndex].stravaActivityId ||
          !sampleResult.activities[sampleIndex].activityDate) {
        throw new Error("The supplied sample produced a run without its ID or date.");
      }
    }
    WScript.Echo("Attached sample parsed: " + sampleResult.activities.length + " runs; " +
      sampleResult.skippedNonRuns + " non-run rows skipped.");
  }

  WScript.Echo("Strava CSV import tests passed.");
} catch (error) {
  WScript.Echo("Strava CSV import tests failed: " + error.message);
  WScript.Quit(1);
}
