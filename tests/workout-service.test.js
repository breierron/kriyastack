(function () {
  "use strict";

  function assert(condition, message) {
    if (!condition) {
      throw new Error(message);
    }
  }

  function equal(actual, expected, message) {
    assert(actual === expected, message + " (expected " + expected + ", got " + actual + ")");
  }

  var output = document.querySelector("#result");
  try {
    var key = "kriyaStack.activities.v1";
    var fixture = {
      planned: [
        { id: "legacy-plan", title: "Old plan", extra: { note: "keep" } },
        { id: "dated-plan", title: "Dated plan", plannedDate: "2026-03-01" }
      ],
      completed: [
        { id: "legacy-done", title: "Old completion", custom: 7 },
        { id: "strava-100", title: "Old run", stravaActivityId: "100",
          activityDate: "Nov 19, 2026, 1:33:32 PM", movingTime: "1932", extra: true }
      ],
      otherData: { retained: true }
    };
    Object.defineProperty(fixture, "__proto__", {
      value: { retained: true }, enumerable: true
    });
    var stored = JSON.stringify(fixture);
    var writes = 0;
    var failWrite = false;
    var storage = {
      getItem: function (name) {
        equal(name, key, "Load must use the existing storage key");
        return stored;
      },
      setItem: function (name, value) {
        equal(name, key, "Save must use the existing storage key");
        if (failWrite) {
          throw new Error("storage full");
        }
        writes += 1;
        stored = value;
      }
    };
    var service = window.KriyaWorkoutService.create(storage);
    var state = service.load();
    equal(writes, 0, "Loading must not migrate or rewrite records");
    equal(state.planned[0].plannedDate, undefined, "Legacy plans remain undated");
    equal(state.completed[0].actualWorkoutDate, undefined, "Legacy completions remain undated");
    equal(state.completed[1].activityDate, "Nov 19, 2026, 1:33:32 PM", "Imported date remains unchanged");
    equal(state.completed[1].movingTime, "1932", "Imported metrics remain unchanged");

    state = service.addPlanned(state, "New plan", "2026-04-02");
    equal(state.planned[2].plannedDate, "2026-04-02", "New plan retains its date");
    state = service.addPlanned(state, "Undated plan", "");
    equal(state.planned[3].plannedDate, undefined, "Optional plan date is not invented");
    state = service.complete(state, "Actual run", "dated-plan", "2026-03-02");
    var completion = state.completed[2];
    equal(completion.plannedActivityId, "dated-plan", "Completion retains its plan reference");
    equal(completion.plannedActivityTitle, "Dated plan", "Completion retains its plan title");
    equal(completion.plannedDate, "2026-03-01", "Completion retains its planned date");
    equal(completion.actualWorkoutDate, "2026-03-02", "Completion keeps the actual date separately");
    state = service.complete(state, "Unlinked", "missing", "");
    equal(state.completed[3].plannedActivityId, null, "Unknown references are not retained");
    equal(state.completed[3].actualWorkoutDate, undefined, "Empty actual dates are not invented");
    var noReference = service.complete(
      { planned: [{ id: null, title: "No ID" }], completed: [] }, "Unlinked", null, ""
    );
    equal(noReference.completed[0].plannedActivityTitle, null, "An empty reference never links a plan");

    var csv = "Activity ID,Activity Date,Activity Name,Activity Type,Distance,Moving Time\n" +
      "100,2026-01-01,Existing,Run,5,1200\n" +
      "101,2026-01-02,New run,Run,6,1300\n" +
      "101,2026-01-02,Repeated,Run,6,1300\n" +
      "102,2026-01-03,Walk,Walk,2,500\n";
    var result = service.importCsv(state, csv);
    equal(result.activities.length, 1, "Only a new run is imported");
    equal(result.skippedDuplicates, 2, "Existing and in-file duplicates are counted");
    equal(result.skippedNonRuns, 1, "Non-runs are counted");
    state = result.state;
    equal(state.completed[4].activityDate, "2026-01-02", "Imported date is retained");
    equal(state.completed[4].distance, "6", "Imported distance is retained");
    equal(state.completed[4].movingTime, "1300", "Imported metrics are retained");
    var beforeNoOp = writes;
    result = service.importCsv(state, csv);
    equal(result.state, state, "An import without new runs keeps the current state");
    equal(writes, beforeNoOp, "An import without new runs does not write");

    var reloaded = service.load();
    assert(reloaded.otherData.retained, "Unknown top-level fields survive saving");
    assert(Object.prototype.hasOwnProperty.call(reloaded, "__proto__") && reloaded.__proto__.retained,
      "A top-level __proto__ field survives saving as data");
    equal(reloaded.planned[0].extra.note, "keep", "Unknown planned fields survive saving");
    equal(reloaded.completed[0].custom, 7, "Unknown completed fields survive saving");
    equal(reloaded.completed[1].extra, true, "Unknown imported fields survive saving");
    equal(reloaded.completed[1].activityDate, "Nov 19, 2026, 1:33:32 PM", "Existing imported date survives saving");
    var entries = window.KriyaWorkoutCalendar.collectWorkouts(reloaded);
    equal(entries[0].dateKey, null, "Legacy plan stays unscheduled in the views");
    equal(entries[4].dateKey, null, "Legacy completion stays unscheduled in the views");
    equal(entries[5].dateKey, "2026-11-19", "Imported date remains available to the views");
    equal(entries[6].dateKey, "2026-03-02", "Completion uses its actual date in the views");
    service.save(reloaded);
    equal(service.load().completed.length, 5, "Explicit save round-trips the state");

    var crudStored = JSON.stringify({
      planned: [{ id: "plan-edit", title: "Plan", plannedDate: "2026-04-01", note: "keep" },
        { id: "plan-keep", title: "Keep plan" }],
      completed: [{ id: "done-edit", title: "Imported run", actualWorkoutDate: "2026-04-02",
        stravaActivityId: "strava-1", distance: "5", importedField: true },
        { id: "done-keep", title: "Keep completion" }],
      otherData: { retained: true }
    });
    var crudService = window.KriyaWorkoutService.create({
      getItem: function () { return crudStored; },
      setItem: function (name, value) { crudStored = value; }
    });
    var crudState = crudService.load();
    crudState = crudService.update(crudState, "planned", "plan-edit", {
      title: "Edited plan", plannedDate: "2026-04-03"
    });
    equal(crudState.planned[0].id, "plan-edit", "Editing preserves planned IDs");
    equal(crudState.planned[0].plannedDate, "2026-04-03", "Editing changes planned dates");
    equal(crudState.planned[0].note, "keep", "Editing preserves unrelated planned fields");
    crudState = crudService.update(crudState, "completed", "done-edit", {
      title: "Edited run", actualWorkoutDate: "2026-04-04"
    });
    equal(crudState.completed[0].stravaActivityId, "strava-1",
      "Editing preserves imported IDs");
    equal(crudState.completed[0].distance, "5",
      "Editing preserves imported metrics");
    crudState = crudService.remove(crudState, "planned", "plan-edit");
    equal(crudState.planned.length, 1, "Single deletion removes one planned record");
    equal(crudState.planned[0].id, "plan-keep", "Single deletion preserves other records");
    equal(crudService.load().completed[0].title, "Edited run",
      "Edits survive reload through the service");
    crudState = crudService.deleteAllTestData(crudState);
    equal(crudState.planned.length, 0, "Delete all test data clears plans");
    equal(crudState.completed.length, 0, "Delete all test data clears completions");
    assert(crudService.load().otherData.retained,
      "Delete all test data preserves unrelated local state");

    var snapshot = stored;
    failWrite = true;
    try {
      service.importCsv(state, "Activity ID,Activity Date,Activity Name,Activity Type\n103,2026-01-04,Run,Run\n");
      throw new Error("A failed import save should throw");
    } catch (error) {
      assert(error.savingActivities && error.message === "storage full", "Import identifies save failures");
    }
    equal(stored, snapshot, "Failed import leaves stored data intact");
    equal(state.completed.length, 5, "Failed import leaves in-memory data intact");
    try {
      service.addPlanned(state, "Not saved", "");
      throw new Error("A failed plan save should throw");
    } catch (error) {
      equal(error.message, "storage full", "Plan save failures propagate");
    }
    equal(state.planned.length, 4, "Failed plan save leaves in-memory data intact");
    try {
      service.complete(state, "Not saved", "dated-plan", "2026-03-02");
      throw new Error("A failed completion save should throw");
    } catch (error) {
      equal(error.message, "storage full", "Completion save failures propagate");
    }
    equal(state.completed.length, 5, "Failed completion save leaves in-memory data intact");
    failWrite = false;
    try {
      service.importCsv(state, "not a valid export");
      throw new Error("Invalid CSV should throw");
    } catch (error) {
      assert(!error.savingActivities, "CSV errors are not mistaken for save errors");
    }
    equal(stored, snapshot, "Invalid CSV does not write");

    stored = "{broken";
    equal(service.load().planned.length, 0, "Malformed saved data loads as empty");
    stored = JSON.stringify({ planned: [], completed: "invalid" });
    equal(service.load().completed.length, 0, "Invalid saved shape loads as empty");
    stored = null;
    equal(service.load().planned.length, 0, "Missing saved data loads as empty");
    var unavailable = window.KriyaWorkoutService.create({
      getItem: function () { throw new Error("storage unavailable"); }
    });
    equal(unavailable.load().completed.length, 0, "Read failures retain the existing empty-state fallback");
    output.textContent = "Workout service and compatibility tests passed.";
    output.setAttribute("data-status", "passed");
  } catch (error) {
    output.textContent = "Workout service tests failed: " + error.message;
    output.setAttribute("data-status", "failed");
  }
}());
