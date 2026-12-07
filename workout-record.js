(function (root, factory) {
  "use strict";
  var api = factory();
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  } else {
    root.KriyaWorkoutRecord = api;
  }
}(this, function () {
  "use strict";

  var SCHEMA_VERSION = 1;

  function copy(value) {
    var result = {};
    Object.keys(value || {}).forEach(function (key) {
      result[key] = value[key];
    });
    return result;
  }

  function provenance(activity, source) {
    return {
      source: source || activity.source || "local",
      imported: Boolean(activity.stravaActivityId),
      stravaActivityId: activity.stravaActivityId || null
    };
  }

  function convert(activity, kind, source) {
    var known = {
      schemaVersion: SCHEMA_VERSION,
      id: String(activity.id),
      kind: kind,
      title: activity.title || "",
      plannedDate: activity.plannedDate || null,
      actualDate: activity.actualWorkoutDate || (kind === "actual" ? activity.activityDate : null) || null,
      plannedActivityId: activity.plannedActivityId || null,
      plannedActivityTitle: activity.plannedActivityTitle || null,
      provenance: provenance(activity, source)
    };
    var attributes = {};
    Object.keys(activity).forEach(function (key) {
      if (!Object.prototype.hasOwnProperty.call(known, key) &&
          ["id", "title", "plannedDate", "actualWorkoutDate", "plannedActivityId",
            "plannedActivityTitle"].indexOf(key) === -1) {
        attributes[key] = activity[key];
      }
    });
    known.attributes = attributes;
    return known;
  }

  function fromState(state, source) {
    var records = [];
    (state && state.planned || []).forEach(function (activity) {
      if (activity && activity.id !== undefined && activity.id !== null) {
        records.push(convert(activity, "planned", source));
      }
    });
    (state && state.completed || []).forEach(function (activity) {
      if (activity && activity.id !== undefined && activity.id !== null) {
        records.push(convert(activity, "actual", source));
      }
    });
    return records;
  }

  function toState(records) {
    var state = { planned: [], completed: [] };
    (records || []).forEach(function (record) {
      var activity = copy(record.attributes);
      activity.id = record.id;
      activity.title = record.title;
      if (record.plannedDate) { activity.plannedDate = record.plannedDate; }
      if (record.actualDate) { activity.actualWorkoutDate = record.actualDate; }
      if (record.plannedActivityId) { activity.plannedActivityId = record.plannedActivityId; }
      if (record.plannedActivityTitle) { activity.plannedActivityTitle = record.plannedActivityTitle; }
      if (record.provenance && record.provenance.stravaActivityId) {
        activity.stravaActivityId = record.provenance.stravaActivityId;
      }
      if (record.kind === "planned") { state.planned.push(activity); }
      if (record.kind === "actual") { state.completed.push(activity); }
    });
    return state;
  }

  return {
    SCHEMA_VERSION: SCHEMA_VERSION,
    fromState: fromState,
    toState: toState
  };
}));
