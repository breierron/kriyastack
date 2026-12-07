(function () {
  "use strict";

  function todayDateKey() {
    var today = new Date();
    return today.getFullYear() + "-" +
      ("0" + (today.getMonth() + 1)).slice(-2) + "-" +
      ("0" + today.getDate()).slice(-2);
  }

  function setImportStatus(message, isError) {
    var status = document.querySelector("#strava-import-status");
    status.textContent = message;
    status.className = isError ? "import-status error" : "import-status";
    status.setAttribute("role", isError ? "alert" : "status");
  }

  var service = window.KriyaWorkoutService.create();
  var state = service.load();
  var workoutView = window.KriyaWorkoutView.create({
    onAction: handleWorkoutAction
  });
  var referenceSelect = document.querySelector("#planned-reference");
  var appStatus = document.querySelector("#app-status");
  var pages = Array.prototype.slice.call(document.querySelectorAll("[data-page]"));

  function setAppStatus(message, isError) {
    appStatus.textContent = message;
    appStatus.className = isError ? "app-status error" : "app-status";
    appStatus.setAttribute("role", isError ? "alert" : "status");
  }

  function showPage(pageName) {
    var selected = pageName;
    if (!document.getElementById(selected)) {
      selected = "plan";
    }
    pages.forEach(function (page) {
      var isActive = page.id === selected;
      page.hidden = !isActive;
      page.setAttribute("aria-hidden", isActive ? "false" : "true");
    });
    document.querySelectorAll("[data-page-link]").forEach(function (link) {
      var isActive = link.getAttribute("data-page-link") === selected;
      link.setAttribute("aria-current", isActive ? "page" : "false");
    });
  }

  function renderReferenceOptions() {
    while (referenceSelect.options.length > 1) {
      referenceSelect.remove(1);
    }
    state.planned.forEach(function (activity) {
      var option = document.createElement("option");
      option.value = activity.id;
      option.textContent = activity.title;
      referenceSelect.appendChild(option);
    });
  }

  function render() {
    renderReferenceOptions();
    workoutView.render(state);
  }

  function openEdit(kind, id) {
    var collection = kind === "planned" ? state.planned : state.completed;
    var activity = collection.filter(function (candidate) {
      return candidate.id === id;
    })[0];
    if (!activity) {
      return;
    }
    document.querySelector("#edit-workout-kind").value = kind;
    document.querySelector("#edit-workout-id").value = id;
    document.querySelector("#edit-workout-title").value = activity.title || "";
    document.querySelector("#edit-workout-date").value =
      kind === "planned" ? (activity.plannedDate || "") : (activity.actualWorkoutDate || "");
    document.querySelector("#edit-workout-panel").hidden = false;
    document.querySelector("#edit-workout-title").focus();
  }

  function handleWorkoutAction(action, kind, id) {
    if (action === "edit-workout") {
      openEdit(kind, id);
      return;
    }
    if (action === "delete-workout" &&
        window.confirm("Delete this workout? This cannot be undone.")) {
      try {
        state = service.remove(state, kind, id);
        setAppStatus("Workout deleted.", false);
        render();
      } catch (error) {
        setAppStatus("Could not delete workout: " + error.message, true);
      }
    }
  }

  document.querySelector("#actual-workout-date").value = todayDateKey();

  document.querySelector("#planned-form").addEventListener("submit", function (event) {
    event.preventDefault();
    var input = document.querySelector("#planned-title");
    var title = input.value.trim();
    if (!title) {
      return;
    }

    state = service.addPlanned(
      state, title, document.querySelector("#planned-date").value
    );
    input.value = "";
    document.querySelector("#planned-date").value = "";
    render();
  });

  document.querySelector("#completed-form").addEventListener("submit", function (event) {
    event.preventDefault();
    var input = document.querySelector("#completed-title");
    var title = input.value.trim();
    if (!title) {
      return;
    }

    state = service.complete(
      state, title, document.querySelector("#planned-reference").value || null,
      document.querySelector("#actual-workout-date").value
    );
    input.value = "";
    document.querySelector("#planned-reference").value = "";
    document.querySelector("#actual-workout-date").value = todayDateKey();
    render();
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
      var reason = reader.error && reader.error.message ?
        reader.error.message : "The file could not be read.";
      setImportStatus("Import failed: " + reason, true);
    };
    reader.onload = function () {
      var result;
      try {
        result = service.importCsv(state, String(reader.result || ""));
      } catch (error) {
        setImportStatus(
          (error.savingActivities ? "Import failed while saving activities: " : "Import failed: ") +
            error.message,
          true
        );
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

      state = result.state;
      render();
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

  document.querySelector("#edit-workout-form").addEventListener("submit", function (event) {
    event.preventDefault();
    var kind = document.querySelector("#edit-workout-kind").value;
    var id = document.querySelector("#edit-workout-id").value;
    var title = document.querySelector("#edit-workout-title").value.trim();
    var date = document.querySelector("#edit-workout-date").value;
    if (!title) {
      setAppStatus("Activity title is required.", true);
      return;
    }
    try {
      state = service.update(state, kind, id, {
        title: title,
        plannedDate: kind === "planned" ? date : undefined,
        actualWorkoutDate: kind === "completed" ? date : undefined
      });
      document.querySelector("#edit-workout-panel").hidden = true;
      setAppStatus("Workout updated.", false);
      render();
    } catch (error) {
      setAppStatus("Could not update workout: " + error.message, true);
    }
  });

  document.querySelector("#cancel-edit-workout").addEventListener("click", function () {
    document.querySelector("#edit-workout-panel").hidden = true;
  });

  document.querySelector("#delete-all-test-data").addEventListener("click", function () {
    if (!window.confirm(
      "Delete all test data? This removes every local planned and completed workout."
    )) {
      return;
    }
    try {
      state = service.deleteAllTestData(state);
      document.querySelector("#edit-workout-panel").hidden = true;
      setAppStatus("All local test data deleted.", false);
      render();
    } catch (error) {
      setAppStatus("Could not delete test data: " + error.message, true);
    }
  });

  document.querySelectorAll("[data-page-link]").forEach(function (link) {
    link.addEventListener("click", function () {
      showPage(link.getAttribute("data-page-link"));
    });
  });
  window.addEventListener("hashchange", function () {
    showPage(window.location.hash.substring(1));
  });

  render();
  showPage(window.location.hash.substring(1) || "plan");
})();
