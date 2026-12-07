(function (root) {
  "use strict";

  var STORAGE_KEY = "kriyaStack.activities.v1";

  function localStorageAdapter(storage) {
    return {
      load: function () {
        try {
          var saved = storage.getItem(STORAGE_KEY);
          return saved ? root.KriyaWorkoutCalendar.normalizeState(JSON.parse(saved)) :
            { planned: [], completed: [] };
        } catch (error) {
          return { planned: [], completed: [] };
        }
      },
      save: function (state) {
        storage.setItem(STORAGE_KEY, JSON.stringify(state));
      }
    };
  }

  function createId() {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      return crypto.randomUUID();
    }
    return "activity-" + Date.now() + "-" + Math.random().toString(16).slice(2);
  }

  // Copy the container before saving so failed writes do not alter the current state.
  function withActivities(state, collection, activities) {
    var next = {};
    for (var key in state) {
      if (Object.prototype.hasOwnProperty.call(state, key)) {
        Object.defineProperty(next, key, {
          value: state[key], enumerable: true, configurable: true, writable: true
        });
      }
    }
    next[collection] = activities;
    return next;
  }

  function withUpdatedActivity(state, collection, id, changes) {
    var activities = state[collection].map(function (activity) {
      if (activity.id !== id) {
        return activity;
      }
      var updated = {};
      for (var key in activity) {
        if (Object.prototype.hasOwnProperty.call(activity, key)) {
          updated[key] = activity[key];
        }
      }
      for (var changeKey in changes) {
        if (Object.prototype.hasOwnProperty.call(changes, changeKey)) {
          if (changes[changeKey] === undefined) {
            delete updated[changeKey];
          } else {
            updated[changeKey] = changes[changeKey];
          }
        }
      }
      return updated;
    });
    return withActivities(state, collection, activities);
  }

  function create(storage) {
    var options = storage && storage.mode ? storage : { mode: "local", storage: storage };
    var mode = options.mode || "local";
    if (mode !== "local" && mode !== "gcp") {
      throw new Error("Persistence mode must be local or gcp.");
    }
    var adapter = mode === "local" ? localStorageAdapter(options.storage || root.localStorage) :
      options.adapter;
    if (!adapter || typeof adapter.load !== "function" || typeof adapter.save !== "function") {
      throw new Error("GCP mode requires an explicit persistence adapter.");
    }

    function save(state) {
      return adapter.save(state);
    }

    return {
      load: adapter.load,
      save: save,
      addPlanned: function (state, title, date) {
        var activity = { id: createId(), title: title };
        var plannedDate = root.KriyaWorkoutCalendar.dateKey(date);
        if (plannedDate) {
          activity.plannedDate = plannedDate;
        }
        return save(withActivities(state, "planned", state.planned.concat([activity])));
      },
      complete: function (state, title, plannedActivityId, date) {
        var planned = null;
        for (var index = 0; plannedActivityId && index < state.planned.length; index += 1) {
          if (state.planned[index].id === plannedActivityId) {
            planned = state.planned[index];
            break;
          }
        }
        var activity = {
          id: createId(),
          title: title,
          plannedActivityId: planned ? planned.id : null,
          plannedActivityTitle: planned ? planned.title : null
        };
        var actualDate = root.KriyaWorkoutCalendar.dateKey(date);
        var plannedDate = planned && root.KriyaWorkoutCalendar.dateKey(planned.plannedDate);
        if (actualDate) {
          activity.actualWorkoutDate = actualDate;
        }
        if (plannedDate) {
          activity.plannedDate = plannedDate;
        }
        return save(withActivities(state, "completed", state.completed.concat([activity])));
      },
      update: function (state, kind, id, changes) {
        var collection = kind === "planned" ? "planned" : "completed";
        var normalized = {};
        if (Object.prototype.hasOwnProperty.call(changes, "title")) {
          normalized.title = String(changes.title).trim();
        }
        if (collection === "planned" &&
            Object.prototype.hasOwnProperty.call(changes, "plannedDate")) {
          normalized.plannedDate = root.KriyaWorkoutCalendar.dateKey(changes.plannedDate);
        }
        if (collection === "completed" &&
            Object.prototype.hasOwnProperty.call(changes, "actualWorkoutDate")) {
          normalized.actualWorkoutDate =
            root.KriyaWorkoutCalendar.dateKey(changes.actualWorkoutDate);
        }
        return save(withUpdatedActivity(state, collection, id, normalized));
      },
      remove: function (state, kind, id) {
        var collection = kind === "planned" ? "planned" : "completed";
        return save(withActivities(
          state,
          collection,
          state[collection].filter(function (activity) {
            return activity.id !== id;
          })
        ));
      },
      deleteAllTestData: function (state) {
        return save(withActivities(
          withActivities(state, "planned", []), "completed", []
        ));
      },
      importCsv: function (state, text) {
        var result = root.StravaCsvImport.importActivities(text, state.completed);
        if (result.activities.length > 0) {
          try {
            result.state = save(withActivities(
              state, "completed", state.completed.concat(result.activities)
            ));
          } catch (error) {
            var saveError = new Error(error.message);
            saveError.savingActivities = true;
            throw saveError;
          }
        } else {
          result.state = state;
        }
        return result;
      }
    };
  }

  root.KriyaWorkoutService = { create: create };
}(this));
