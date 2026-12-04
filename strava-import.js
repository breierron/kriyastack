(function (root) {
  "use strict";

  function trim(value) {
    return String(value || "").replace(/^\s+|\s+$/g, "");
  }

  function parseCsv(text) {
    if (typeof text !== "string") {
      throw new Error("The selected file could not be read as text.");
    }

    text = text.replace(/^\uFEFF/, "");
    var rows = [];
    var row = [];
    var field = "";
    var quoted = false;

    for (var i = 0; i < text.length; i += 1) {
      var character = text.charAt(i);

      if (quoted) {
        if (character === '"') {
          if (text.charAt(i + 1) === '"') {
            field += '"';
            i += 1;
          } else {
            quoted = false;
          }
        } else {
          field += character;
        }
      } else if (character === '"' && field === "") {
        quoted = true;
      } else if (character === ",") {
        row.push(field);
        field = "";
      } else if (character === "\r" || character === "\n") {
        if (character === "\r" && text.charAt(i + 1) === "\n") {
          i += 1;
        }
        row.push(field);
        rows.push(row);
        row = [];
        field = "";
      } else {
        field += character;
      }
    }

    if (quoted) {
      throw new Error("The CSV contains an unclosed quoted field.");
    }

    if (field !== "" || row.length > 0) {
      row.push(field);
      rows.push(row);
    }

    return rows;
  }

  function hasColumn(headers, name) {
    for (var i = 0; i < headers.length; i += 1) {
      if (trim(headers[i]) === name) {
        return true;
      }
    }
    return false;
  }

  function columnValue(row, headers, name) {
    for (var i = 0; i < headers.length; i += 1) {
      if (trim(headers[i]) === name && trim(row[i])) {
        return trim(row[i]);
      }
    }
    return "";
  }

  function columnValueAt(row, headers, name, occurrence) {
    var match = 0;
    for (var i = 0; i < headers.length; i += 1) {
      if (trim(headers[i]) === name) {
        if (match === occurrence) {
          return trim(row[i]);
        }
        match += 1;
      }
    }
    return "";
  }

  function columnCount(headers, name) {
    var count = 0;
    for (var i = 0; i < headers.length; i += 1) {
      if (trim(headers[i]) === name) {
        count += 1;
      }
    }
    return count;
  }

  function isRun(activityType) {
    return activityType.toLowerCase().indexOf("run") !== -1;
  }

  function importActivities(text, existingCompleted) {
    var rows = parseCsv(text);
    if (rows.length < 2) {
      throw new Error("The CSV does not contain any activity rows.");
    }

    var headers = rows[0];
    if (!hasColumn(headers, "Activity ID")) {
      throw new Error("The CSV is missing the Activity ID column.");
    }
    if (!hasColumn(headers, "Activity Name")) {
      throw new Error("The CSV is missing the Activity Name column.");
    }
    if (!hasColumn(headers, "Activity Type") && !hasColumn(headers, "Type")) {
      throw new Error("The CSV is missing an activity type column.");
    }
    if (!hasColumn(headers, "Activity Date") && !hasColumn(headers, "Start Time")) {
      throw new Error("The CSV is missing an activity date column.");
    }

    var seenIds = {};
    for (var existingIndex = 0; existingCompleted && existingIndex < existingCompleted.length; existingIndex += 1) {
      var existingId = trim(existingCompleted[existingIndex].stravaActivityId);
      if (existingId) {
        seenIds["$" + existingId] = true;
      }
    }

    var activities = [];
    var skippedNonRuns = 0;
    var skippedDuplicates = 0;

    for (var rowIndex = 1; rowIndex < rows.length; rowIndex += 1) {
      var activityRow = rows[rowIndex];
      var hasValues = false;
      for (var cellIndex = 0; cellIndex < activityRow.length; cellIndex += 1) {
        if (trim(activityRow[cellIndex])) {
          hasValues = true;
          break;
        }
      }
      if (!hasValues) {
        continue;
      }

      var activityType = columnValue(activityRow, headers, "Activity Type") ||
        columnValue(activityRow, headers, "Type");
      if (!isRun(activityType)) {
        skippedNonRuns += 1;
        continue;
      }

      var activityId = columnValue(activityRow, headers, "Activity ID");
      var title = columnValue(activityRow, headers, "Activity Name");
      var activityDate = columnValue(activityRow, headers, "Activity Date") ||
        columnValue(activityRow, headers, "Start Time");
      if (!activityId || !title || !activityDate) {
        throw new Error("CSV row " + (rowIndex + 1) + " is missing a run ID, name, or date.");
      }

      var idKey = "$" + activityId;
      if (seenIds[idKey]) {
        skippedDuplicates += 1;
        continue;
      }
      seenIds[idKey] = true;

      var distanceColumnCount = columnCount(headers, "Distance");
      activities.push({
        id: "strava-" + activityId,
        title: title,
        plannedActivityId: null,
        plannedActivityTitle: null,
        stravaActivityId: activityId,
        activityDate: activityDate,
        activityType: activityType,
        distance: distanceColumnCount === 1 ?
          columnValueAt(activityRow, headers, "Distance", 0) : "",
        distanceKilometers: distanceColumnCount > 1 ?
          columnValueAt(activityRow, headers, "Distance", 0) : "",
        distanceMeters: distanceColumnCount > 1 ?
          columnValueAt(activityRow, headers, "Distance", 1) : "",
        elapsedTime: columnValue(activityRow, headers, "Elapsed Time"),
        movingTime: columnValue(activityRow, headers, "Moving Time"),
        averageHeartRate: columnValue(activityRow, headers, "Average Heart Rate"),
        maxHeartRate: columnValue(activityRow, headers, "Max Heart Rate"),
        calories: columnValue(activityRow, headers, "Calories"),
        pace: columnValue(activityRow, headers, "Average Grade Adjusted Pace")
      });
    }

    return {
      activities: activities,
      skippedNonRuns: skippedNonRuns,
      skippedDuplicates: skippedDuplicates
    };
  }

  root.StravaCsvImport = {
    importActivities: importActivities
  };
}(this));
