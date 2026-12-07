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

  function dateFromKey(value) {
    var parts = value.split("-");
    return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  }

  function todayDateKey() {
    var today = new Date();
    return today.getFullYear() + "-" +
      ("0" + (today.getMonth() + 1)).slice(-2) + "-" +
      ("0" + today.getDate()).slice(-2);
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

  function workoutTitle(entry) {
    return String(entry.record.title || "Untitled workout");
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

  function workoutText(entry) {
    return entry.kind === "completed" ?
      completedActivityText(entry.record) : String(entry.record.title || "Untitled workout");
  }

  function create(options) {
    options = options || {};
    var tableBody = document.querySelector("#workout-table-body");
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
    var activeCalendarDate = todayDateKey();
    var tablePage = 1;
    var tablePageSize = 25;
    var state = { planned: [], completed: [] };
    var currentView = "table";

    calendarMonth.setDate(1);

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
        emptyCell.colSpan = 4;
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
        var actionsCell = document.createElement("td");
        var editButton = document.createElement("button");
        var deleteButton = document.createElement("button");
        dateCell.textContent = entry.dateKey || "Unscheduled";
        stateCell.scope = "row";
        stateCell.className = entry.kind === "planned" ? "planned-state" : "completed-state";
        stateCell.textContent = entry.kind === "planned" ? "Planned" : "Completed";
        workoutCell.textContent = workoutText(entry);
        editButton.type = "button";
        editButton.className = "edit-workout";
        editButton.textContent = "Edit";
        editButton.setAttribute("aria-label", "Edit " + workoutTitle(entry));
        editButton.setAttribute("data-workout-kind", entry.kind);
        editButton.setAttribute("data-workout-id", entry.record.id);
        deleteButton.type = "button";
        deleteButton.className = "delete-workout";
        deleteButton.textContent = "Delete";
        deleteButton.setAttribute("aria-label", "Delete " + workoutTitle(entry));
        deleteButton.setAttribute("data-workout-kind", entry.kind);
        deleteButton.setAttribute("data-workout-id", entry.record.id);
        actionsCell.appendChild(editButton);
        actionsCell.appendChild(deleteButton);
        row.appendChild(dateCell);
        row.appendChild(stateCell);
        row.appendChild(workoutCell);
        row.appendChild(actionsCell);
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
        preferredFocus = days.filter(function (day) {
          return day.inMonth;
        })[0].dateKey;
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

    function entries() {
      return window.KriyaWorkoutCalendar.collectWorkouts(state);
    }

    function updateView(mode) {
      currentView = window.KriyaWorkoutCalendar.setViewMode(
        mode, tableView, calendarView, tableButton, calendarButton, paginationView
      );
      return currentView;
    }

    function render(nextState, focusDate) {
      state = nextState;
      var allEntries = entries();
      renderTable(allEntries);
      renderCalendar(allEntries, focusDate);
      renderUnscheduled(allEntries);
    }

    tableBody.addEventListener("click", function (event) {
      var button = event.target;
      var kind = button.getAttribute("data-workout-kind");
      var id = button.getAttribute("data-workout-id");
      if (kind && id && typeof options.onAction === "function") {
        options.onAction(button.className, kind, id);
      }
    });

    tableButton.addEventListener("click", function () {
      updateView("table");
    });
    calendarButton.addEventListener("click", function () {
      updateView("calendar");
    });
    previousPageButton.addEventListener("click", function () {
      if (currentView !== "table") {
        return;
      }
      tablePage -= 1;
      renderTable(entries());
    });
    nextPageButton.addEventListener("click", function () {
      if (currentView !== "table") {
        return;
      }
      tablePage += 1;
      renderTable(entries());
    });
    document.querySelector("#calendar-previous-month").addEventListener("click", function () {
      if (currentView !== "calendar") {
        return;
      }
      calendarMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() - 1, 1);
      activeCalendarDate = calendarMonth.getFullYear() + "-" +
        ("0" + (calendarMonth.getMonth() + 1)).slice(-2) + "-01";
      renderCalendar(entries());
    });
    document.querySelector("#calendar-next-month").addEventListener("click", function () {
      if (currentView !== "calendar") {
        return;
      }
      calendarMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 1);
      activeCalendarDate = calendarMonth.getFullYear() + "-" +
        ("0" + (calendarMonth.getMonth() + 1)).slice(-2) + "-01";
      renderCalendar(entries());
    });
    calendarGrid.addEventListener("keydown", function (event) {
      if (currentView !== "calendar") {
        return;
      }
      if (!event.target || !event.target.getAttribute("data-date")) {
        return;
      }
      var nextDate = window.KriyaWorkoutCalendar.moveDate(
        event.target.getAttribute("data-date"), event.key
      );
      if (!nextDate) {
        return;
      }
      event.preventDefault();
      activeCalendarDate = nextDate;
      var nextDateParts = nextDate.split("-");
      calendarMonth = new Date(Number(nextDateParts[0]), Number(nextDateParts[1]) - 1, 1);
      renderCalendar(entries(), nextDate);
    });

    updateView("table");
    return { render: render };
  }

  window.KriyaWorkoutView = { create: create };
})();
