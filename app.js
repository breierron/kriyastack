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
  var workoutView = window.KriyaWorkoutView.create();
  var referenceSelect = document.querySelector("#planned-reference");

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

  render();
})();
