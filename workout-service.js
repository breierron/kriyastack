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

  function create(storage) {
    var adapter = localStorageAdapter(storage || root.localStorage);

    function save(state) {
      adapter.save(state);
      return state;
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
