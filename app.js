(function () {
  "use strict";

  function addTextItem(list, text, className) {
    var item = document.createElement("li");
    if (className) {
      item.className = className;
    }
    item.textContent = text;
    list.appendChild(item);
  }

  function todayDateKey() {
    var today = new Date();
    return today.getFullYear() + "-" +
      ("0" + (today.getMonth() + 1)).slice(-2) + "-" +
      ("0" + today.getDate()).slice(-2);
  }

  function dateFromKey(value) {
    var parts = value.split("-");
    return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  }

  function monthHeading(date) {
    var months = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];
    return months[date.getMonth()] + " " + date.getFullYear();
  }

  function longDateLabel(value) {
    return dateFromKey(value).toLocaleDateString(undefined, {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  }

  function workoutText(entry) {
    return entry.kind === "completed" ?
      completedActivityText(entry.record) : String(entry.record.title || "Untitled workout");
  }

  function workoutTitle(entry) {
    return String(entry.record.title || "Untitled workout");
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

  var tableBody = document.querySelector("#workout-table-body");
  var referenceSelect = document.querySelector("#planned-reference");
  var calendarGrid = document.querySelector("#workout-calendar-grid");
  var unscheduledList = document.querySelector("#unscheduled-workout-list");
  var tableView = document.querySelector("#workout-table-view");
  var calendarView = document.querySelector("#workout-calendar-view");
  var tableButton = document.querySelector("#table-view-button");
  var calendarButton = document.querySelector("#calendar-view-button");
  var paginationView = document.querySelector(".table-pagination");
  var previousPageButton = document.querySelector("#workout-previous-page");
  var nextPageButton = document.querySelector("#workout-next-page");
  var pageStatus = document.querySelector("#workout-page-status");
  var calendarHeading = document.querySelector("#calendar-month-heading");
  var calendarMonth = new Date();
  calendarMonth.setDate(1);
  var activeCalendarDate = todayDateKey();
  var tablePage = 1;
  var tablePageSize = 25;

  function renderReferenceOptions(state) {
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

  function renderTable(entries) {
    var pagination = window.KriyaWorkoutCalendar.paginateWorkouts(
      entries, tablePage, tablePageSize
    );
    tablePage = pagination.page;
    pageStatus.textContent = pagination.start + "-" + pagination.end + " of " + pagination.total;
    previousPageButton.disabled = pagination.page <= 1;
    nextPageButton.disabled = pagination.page >= pagination.totalPages;
    tableBody.replaceChildren();
    if (pagination.total === 0) {
      var emptyRow = document.createElement("tr");
      var emptyCell = document.createElement("td");
      emptyCell.colSpan = 3;
      emptyCell.className = "empty";
      emptyCell.textContent = "No workouts yet.";
      emptyRow.appendChild(emptyCell);
      tableBody.appendChild(emptyRow);
      return;
    }

    pagination.entries.forEach(function (entry) {
      var row = document.createElement("tr");
      var dateCell = document.createElement("td");
      var stateCell = document.createElement("th");
      var workoutCell = document.createElement("td");
      dateCell.textContent = entry.dateKey || "Unscheduled";
      stateCell.scope = "row";
      stateCell.className = entry.kind === "planned" ? "planned-state" : "completed-state";
      stateCell.textContent = entry.kind === "planned" ? "Planned" : "Completed";
      workoutCell.textContent = workoutText(entry);
      row.appendChild(dateCell);
      row.appendChild(stateCell);
      row.appendChild(workoutCell);
      tableBody.appendChild(row);
    });
  }

  function renderCalendar(entries, focusDate) {
    var weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    var grouped = {};
    var days = window.KriyaWorkoutCalendar.monthDays(
      calendarMonth.getFullYear(),
      calendarMonth.getMonth()
    );
    calendarGrid.replaceChildren();
    calendarHeading.textContent = monthHeading(calendarMonth);

    var headingRow = document.createElement("div");
    headingRow.setAttribute("role", "row");
    weekdays.forEach(function (weekday) {
      var heading = document.createElement("div");
      heading.setAttribute("role", "columnheader");
      heading.textContent = weekday;
      headingRow.appendChild(heading);
    });
    calendarGrid.appendChild(headingRow);

    entries.forEach(function (entry) {
      if (!entry.dateKey) {
        return;
      }
      var key = "$" + entry.dateKey;
      if (!grouped[key]) {
        grouped[key] = [];
      }
      grouped[key].push(entry);
    });

    var preferredFocus = focusDate || activeCalendarDate;
    var focusIsInGrid = days.some(function (day) {
      return day.dateKey === preferredFocus;
    });
    if (!focusIsInGrid) {
      var firstDay = days.filter(function (day) {
        return day.inMonth;
      })[0];
      preferredFocus = firstDay.dateKey;
    }
    activeCalendarDate = preferredFocus;

    for (var week = 0; week < 6; week += 1) {
      var weekRow = document.createElement("div");
      weekRow.setAttribute("role", "row");
      for (var dayIndex = 0; dayIndex < 7; dayIndex += 1) {
        var day = days[week * 7 + dayIndex];
        var cell = document.createElement("div");
        var dayNumber = document.createElement("time");
        var eventList = document.createElement("ul");
        var dayEntries = grouped["$" + day.dateKey] || [];
        var accessibleDayLabel = longDateLabel(day.dateKey);
        var accessibleEvents = [];
        dayEntries.forEach(function (entry) {
          accessibleEvents.push(
            (entry.kind === "planned" ? "Planned: " : "Completed: ") + workoutTitle(entry)
          );
        });
        if (accessibleEvents.length > 0) {
          accessibleDayLabel += ", " + accessibleEvents.join("; ");
        } else {
          accessibleDayLabel += ", no workouts";
        }
        cell.setAttribute("role", "gridcell");
        cell.setAttribute("tabindex", day.dateKey === preferredFocus ? "0" : "-1");
        cell.setAttribute("data-date", day.dateKey);
        cell.setAttribute("aria-label", accessibleDayLabel);
        cell.className = "calendar-day" + (day.inMonth ? "" : " outside-month");
        dayNumber.setAttribute("datetime", day.dateKey);
        dayNumber.className = "calendar-day-number";
        dayNumber.textContent = String(Number(day.dateKey.substring(8, 10)));
        cell.appendChild(dayNumber);
        eventList.className = "calendar-workouts";
        dayEntries.forEach(function (entry) {
          var item = document.createElement("li");
          var stateLabel = document.createElement("span");
          var title = document.createElement("span");
          item.className = entry.kind === "planned" ? "planned-workout" : "completed-workout";
          stateLabel.className = "workout-state";
          stateLabel.textContent = entry.kind === "planned" ? "Planned: " : "Completed: ";
          title.textContent = workoutTitle(entry);
          item.appendChild(stateLabel);
          item.appendChild(title);
          eventList.appendChild(item);
        });
        cell.appendChild(eventList);
        weekRow.appendChild(cell);
      }
      calendarGrid.appendChild(weekRow);
    }

    if (focusDate) {
      var focusCell = calendarGrid.querySelector('[data-date="' + focusDate + '"]');
      if (focusCell) {
        focusCell.focus();
      }
    }
  }

  function renderUnscheduled(entries) {
    unscheduledList.replaceChildren();
    var unscheduled = entries.filter(function (entry) {
      return !entry.dateKey;
    });
    if (unscheduled.length === 0) {
      addTextItem(unscheduledList, "No unscheduled workouts.", "empty");
      return;
    }
    unscheduled.forEach(function (entry) {
      addTextItem(
        unscheduledList,
        (entry.kind === "planned" ? "Planned: " : "Completed: ") + workoutText(entry),
        entry.kind === "planned" ? "planned-state" : "completed-state"
      );
    });
  }

  function render(state, focusDate) {
    renderReferenceOptions(state);
    var entries = window.KriyaWorkoutCalendar.collectWorkouts(state);
    renderTable(entries);
    renderCalendar(entries, focusDate);
    renderUnscheduled(entries);
  }

  function updateView(mode) {
    return window.KriyaWorkoutCalendar.setViewMode(
      mode,
      tableView,
      calendarView,
      tableButton,
      calendarButton,
      paginationView
    );
  }

  var service = window.KriyaWorkoutService.create();
  var state = service.load();
  document.querySelector("#actual-workout-date").value = todayDateKey();

  document.querySelector("#planned-form").addEventListener("submit", function (event) {
    event.preventDefault();
    var input = document.querySelector("#planned-title");
    var title = input.value.trim();
    if (!title) {
      return;
    }

    state = service.addPlanned(
      state, title,
      document.querySelector("#planned-date").value
    );
    input.value = "";
    document.querySelector("#planned-date").value = "";
    render(state);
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

  tableButton.addEventListener("click", function () {
    updateView("table");
  });
  calendarButton.addEventListener("click", function () {
    updateView("calendar");
  });
  previousPageButton.addEventListener("click", function () {
    tablePage -= 1;
    renderTable(window.KriyaWorkoutCalendar.collectWorkouts(state));
  });
  nextPageButton.addEventListener("click", function () {
    tablePage += 1;
    renderTable(window.KriyaWorkoutCalendar.collectWorkouts(state));
  });
  document.querySelector("#calendar-previous-month").addEventListener("click", function () {
    calendarMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() - 1, 1);
    activeCalendarDate = calendarMonth.getFullYear() + "-" +
      ("0" + (calendarMonth.getMonth() + 1)).slice(-2) + "-01";
    renderCalendar(window.KriyaWorkoutCalendar.collectWorkouts(state));
  });
  document.querySelector("#calendar-next-month").addEventListener("click", function () {
    calendarMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 1);
    activeCalendarDate = calendarMonth.getFullYear() + "-" +
      ("0" + (calendarMonth.getMonth() + 1)).slice(-2) + "-01";
    renderCalendar(window.KriyaWorkoutCalendar.collectWorkouts(state));
  });
  calendarGrid.addEventListener("keydown", function (event) {
    if (!event.target || !event.target.getAttribute("data-date")) {
      return;
    }
    var nextDate = window.KriyaWorkoutCalendar.moveDate(
      event.target.getAttribute("data-date"),
      event.key
    );
    if (!nextDate) {
      return;
    }
    event.preventDefault();
    activeCalendarDate = nextDate;
    var nextDateParts = nextDate.split("-");
    calendarMonth = new Date(Number(nextDateParts[0]), Number(nextDateParts[1]) - 1, 1);
    renderCalendar(window.KriyaWorkoutCalendar.collectWorkouts(state), nextDate);
  });

  render(state);
  updateView("table");
})();
