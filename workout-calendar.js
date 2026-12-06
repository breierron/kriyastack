(function (root) {
  "use strict";

  function dateKey(value) {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      return null;
    }

    var year = Number(value.substring(0, 4));
    var month = Number(value.substring(5, 7));
    var day = Number(value.substring(8, 10));
    var date = new Date(0);
    date.setHours(0, 0, 0, 0);
    date.setFullYear(year, month - 1, day);
    if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
      return null;
    }
    return value;
  }

  function normalizeState(parsed) {
    if (!parsed ||
        Object.prototype.toString.call(parsed.planned) !== "[object Array]" ||
        Object.prototype.toString.call(parsed.completed) !== "[object Array]") {
      return { planned: [], completed: [] };
    }
    return parsed;
  }

  function importedDateKey(activity) {
    if (!activity || !activity.stravaActivityId || typeof activity.activityDate !== "string") {
      return null;
    }
    var activityDate = activity.activityDate;
    var isoMatch = activityDate.match(
      /^(\d{4}-\d{2}-\d{2})(?:$|[T ](?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:(?:0\d|1[0-3]):?[0-5]\d|14:?00))?)$/i
    );
    if (isoMatch) {
      return dateKey(isoMatch[1]);
    }

    var stravaMatch = activityDate.match(
      /^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{1,2}), (\d{4}), (\d{1,2}):([0-5]\d):([0-5]\d) (AM|PM)$/i
    );
    if (!stravaMatch) {
      return null;
    }

    var monthNames = ["jan", "feb", "mar", "apr", "may", "jun",
      "jul", "aug", "sep", "oct", "nov", "dec"];
    var month = 0;
    for (var monthIndex = 0; monthIndex < monthNames.length; monthIndex += 1) {
      if (monthNames[monthIndex] === stravaMatch[1].toLowerCase()) {
        month = monthIndex + 1;
        break;
      }
    }
    if (month === 0) {
      return null;
    }
    var day = Number(stravaMatch[2]);
    var year = Number(stravaMatch[3]);
    var hour = Number(stravaMatch[4]);
    if (hour < 1 || hour > 12) {
      return null;
    }

    return dateKey(year + "-" + ("0" + month).slice(-2) + "-" +
      ("0" + day).slice(-2));
  }

  function workoutDateKey(activity, kind) {
    if (!activity || typeof activity !== "object") {
      return null;
    }
    if (kind === "planned") {
      return dateKey(activity.plannedDate);
    }
    return dateKey(activity.actualWorkoutDate) || importedDateKey(activity);
  }

  function collectWorkouts(state) {
    var entries = [];
    var planned = state.planned || [];
    var completed = state.completed || [];
    var index;
    for (index = 0; index < planned.length; index += 1) {
      var activity = planned[index];
      entries.push({
        kind: "planned",
        record: activity,
        dateKey: workoutDateKey(activity, "planned")
      });
    }
    for (index = 0; index < completed.length; index += 1) {
      var completedActivity = completed[index];
      entries.push({
        kind: "completed",
        record: completedActivity,
        dateKey: workoutDateKey(completedActivity, "completed")
      });
    }
    return entries;
  }

  function paginateWorkouts(entries, requestedPage, pageSize) {
    var size = Number(pageSize);
    if (!isFinite(size) || size < 1) {
      size = 25;
    }
    size = Math.floor(size);

    var total = entries.length;
    var totalPages = total === 0 ? 1 : Math.ceil(total / size);
    var page = Number(requestedPage);
    if (!isFinite(page) || page < 1) {
      page = 1;
    }
    page = Math.min(Math.floor(page), totalPages);
    var startIndex = total === 0 ? 0 : (page - 1) * size;
    var endIndex = Math.min(startIndex + size, total);

    return {
      page: page,
      pageSize: size,
      total: total,
      totalPages: totalPages,
      start: total === 0 ? 0 : startIndex + 1,
      end: endIndex,
      entries: entries.slice(startIndex, endIndex)
    };
  }

  function monthDays(year, month) {
    var first = new Date(year, month, 1);
    var start = new Date(year, month, 1 - first.getDay());
    var days = [];
    for (var index = 0; index < 42; index += 1) {
      var current = new Date(start.getFullYear(), start.getMonth(), start.getDate() + index);
      var key = current.getFullYear() + "-" +
        ("0" + (current.getMonth() + 1)).slice(-2) + "-" +
        ("0" + current.getDate()).slice(-2);
      days.push({
        dateKey: key,
        inMonth: current.getFullYear() === year && current.getMonth() === month
      });
    }
    return days;
  }

  function moveDate(dateValue, key) {
    var validKey = dateKey(dateValue);
    if (!validKey) {
      return null;
    }
    var year = Number(validKey.substring(0, 4));
    var month = Number(validKey.substring(5, 7)) - 1;
    var day = Number(validKey.substring(8, 10));
    var date = new Date(year, month, day);

    if (key === "ArrowLeft") {
      date.setDate(date.getDate() - 1);
    } else if (key === "ArrowRight") {
      date.setDate(date.getDate() + 1);
    } else if (key === "ArrowUp") {
      date.setDate(date.getDate() - 7);
    } else if (key === "ArrowDown") {
      date.setDate(date.getDate() + 7);
    } else if (key === "Home") {
      date.setDate(date.getDate() - date.getDay());
    } else if (key === "End") {
      date.setDate(date.getDate() + (6 - date.getDay()));
    } else if (key === "PageUp" || key === "PageDown") {
      var targetMonth = month + (key === "PageUp" ? -1 : 1);
      var lastDay = new Date(year, targetMonth + 1, 0).getDate();
      date = new Date(year, targetMonth, Math.min(day, lastDay));
    } else {
      return null;
    }

    return date.getFullYear() + "-" +
      ("0" + (date.getMonth() + 1)).slice(-2) + "-" +
      ("0" + date.getDate()).slice(-2);
  }

  function setViewMode(
    mode, tableView, calendarView, tableButton, calendarButton, paginationView
  ) {
    var isCalendar = mode === "calendar";
    tableView.hidden = isCalendar;
    calendarView.hidden = !isCalendar;
    if (paginationView) {
      paginationView.hidden = isCalendar;
    }
    tableButton.setAttribute("aria-pressed", isCalendar ? "false" : "true");
    calendarButton.setAttribute("aria-pressed", isCalendar ? "true" : "false");
    return isCalendar ? "calendar" : "table";
  }

  root.KriyaWorkoutCalendar = {
    dateKey: dateKey,
    normalizeState: normalizeState,
    importedDateKey: importedDateKey,
    workoutDateKey: workoutDateKey,
    collectWorkouts: collectWorkouts,
    paginateWorkouts: paginateWorkouts,
    monthDays: monthDays,
    moveDate: moveDate,
    setViewMode: setViewMode
  };
}(this));
