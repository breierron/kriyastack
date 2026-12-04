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
        var text = activity.title;
        if (activity.plannedActivityTitle) {
          text += " (from planned: " + activity.plannedActivityTitle + ")";
        }
        addTextItem(completedList, text);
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

  render(state);
})();
