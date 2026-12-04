(function () {
  "use strict";

  var STORAGE_KEY = "kriyaStack.activities.v1";

  function emptyState() {
    return { planned: [], completed: [] };
  }

  function loadState(storage) {
    try {
      var saved = storage.getItem(STORAGE_KEY);
      if (!saved) {
        return emptyState();
      }

      var parsed = JSON.parse(saved);
      if (!parsed || !Array.isArray(parsed.planned) || !Array.isArray(parsed.completed)) {
        return emptyState();
      }

      return {
        planned: parsed.planned,
        completed: parsed.completed
      };
    } catch (error) {
      return emptyState();
    }
  }

  function saveState(storage, state) {
    storage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function createId() {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      return crypto.randomUUID();
    }
    return "activity-" + Date.now() + "-" + Math.random().toString(16).slice(2);
  }

  function addTextItem(list, text, empty) {
    var item = document.createElement("li");
    if (empty) {
      item.className = "empty";
    }
    item.textContent = text;
    list.appendChild(item);
  }

  function completedActivityText(activity) {
    var text = activity.title;
    if (activity.plannedActivityTitle) {
      text += " (from planned: " + activity.plannedActivityTitle + ")";
    }

    if (activity.stravaActivityId) {
      var details = [];
      if (activity.activityDate) {
        details.push(activity.activityDate);
      }
      if (activity.distanceKilometers) {
        details.push("Distance: " + activity.distanceKilometers + " km");
      } else if (activity.distanceMeters) {
        details.push("Distance: " + activity.distanceMeters + " m");
      } else if (activity.distance) {
        details.push("Distance (as exported): " + activity.distance);
      }
      if (activity.movingTime) {
        details.push("Moving time: " + formatDuration(activity.movingTime));
      }
      if (activity.elapsedTime) {
        details.push("Elapsed time: " + formatDuration(activity.elapsedTime));
      }
      if (activity.pace) {
        details.push("Grade-adjusted pace: " + activity.pace + " (as exported)");
      }
      if (activity.averageHeartRate) {
        details.push("Average heart rate: " + activity.averageHeartRate + " bpm");
      }
      if (activity.maxHeartRate) {
        details.push("Max heart rate: " + activity.maxHeartRate + " bpm");
      }
      if (activity.calories) {
        details.push("Calories: " + activity.calories);
      }
      if (details.length > 0) {
        text += " (" + details.join("; ") + ")";
      }
    }

    return text;
  }

  function formatDuration(value) {
    if (!/^\d+(\.\d+)?$/.test(String(value))) {
      return value;
    }

    var totalSeconds = Math.round(Number(value));
    var hours = Math.floor(totalSeconds / 3600);
    var minutes = Math.floor((totalSeconds % 3600) / 60);
    var seconds = totalSeconds % 60;
    if (hours > 0) {
      return hours + "h " + minutes + "m " + seconds + "s";
    }
    return minutes + "m " + seconds + "s";
  }

  function setImportStatus(message, isError) {
    var status = document.querySelector("#strava-import-status");
    status.textContent = message;
    status.className = isError ? "import-status error" : "import-status";
    status.setAttribute("role", isError ? "alert" : "status");
  }

  function render(state) {
    var plannedList = document.querySelector("#planned-list");
    var completedList = document.querySelector("#completed-list");
    var referenceSelect = document.querySelector("#planned-reference");

    plannedList.replaceChildren();
    completedList.replaceChildren();
    while (referenceSelect.options.length > 1) {
      referenceSelect.remove(1);
    }

    if (state.planned.length === 0) {
      addTextItem(plannedList, "No planned activities.", true);
    } else {
      state.planned.forEach(function (activity) {
        addTextItem(plannedList, activity.title);

        var option = document.createElement("option");
        option.value = activity.id;
        option.textContent = activity.title;
        referenceSelect.appendChild(option);
      });
    }

    if (state.completed.length === 0) {
      addTextItem(completedList, "No completed activities.", true);
    } else {
      state.completed.forEach(function (activity) {
        addTextItem(completedList, completedActivityText(activity));
      });
    }
  }

  var storage = window.localStorage;
  var state = loadState(storage);

  document.querySelector("#planned-form").addEventListener("submit", function (event) {
    event.preventDefault();
    var input = document.querySelector("#planned-title");
    var title = input.value.trim();
    if (!title) {
      return;
    }

    state.planned.push({
      id: createId(),
      title: title
    });
    saveState(storage, state);
    input.value = "";
    render(state);
  });

  document.querySelector("#completed-form").addEventListener("submit", function (event) {
    event.preventDefault();
    var input = document.querySelector("#completed-title");
    var title = input.value.trim();
    if (!title) {
      return;
    }

    var plannedReference = document.querySelector("#planned-reference");
    var plannedActivityId = plannedReference.value || null;
    var plannedActivityTitle = null;
    if (plannedActivityId) {
      var planned = state.planned.find(function (candidate) {
        return candidate.id === plannedActivityId;
      });
      if (planned) {
        plannedActivityTitle = planned.title;
      } else {
        plannedActivityId = null;
      }
    }
    state.completed.push({
      id: createId(),
      title: title,
      plannedActivityId: plannedActivityId,
      plannedActivityTitle: plannedActivityTitle
    });
    saveState(storage, state);
    input.value = "";
    document.querySelector("#planned-reference").value = "";
    render(state);
  });

  document.querySelector("#strava-import-form").addEventListener("submit", function (event) {
    event.preventDefault();
    var input = document.querySelector("#strava-csv-file");
    var file = input.files[0];
    if (!file) {
      setImportStatus("Choose an activities CSV file first.", true);
      return;
    }
    if (!/\.csv$/i.test(file.name)) {
      setImportStatus("Choose a .csv file from the Strava export.", true);
      return;
    }

    var reader = new FileReader();
    reader.onerror = function () {
      var reason = reader.error && reader.error.message ? reader.error.message : "The file could not be read.";
      setImportStatus("Import failed: " + reason, true);
    };
    reader.onload = function () {
      var result;
      try {
        result = window.StravaCsvImport.importActivities(String(reader.result || ""), state.completed);
      } catch (error) {
        setImportStatus("Import failed: " + error.message, true);
        return;
      }

      if (result.activities.length === 0) {
        setImportStatus(
          "No new runs imported. Skipped " + result.skippedNonRuns +
            " non-run or unclassified rows and " + result.skippedDuplicates + " duplicate runs.",
          false
        );
        return;
      }

      var nextState = {
        planned: state.planned,
        completed: state.completed.concat(result.activities)
      };
      try {
        saveState(storage, nextState);
      } catch (error) {
        setImportStatus("Import failed while saving activities: " + error.message, true);
        return;
      }

      state = nextState;
      render(state);
      setImportStatus(
        "Imported " + result.activities.length + " new runs. Skipped " +
          result.skippedNonRuns + " non-run or unclassified rows and " +
          result.skippedDuplicates + " duplicate runs.",
        false
      );
      input.value = "";
    };
    reader.readAsText(file);
  });

  render(state);
})();
