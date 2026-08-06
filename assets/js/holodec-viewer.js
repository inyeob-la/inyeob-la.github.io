(function () {
  "use strict";

  function embedUrl(modelId) {
    return "https://sketchfab.com/models/" + modelId + "/embed?autostart=1&dnt=1&ui_infos=0&ui_help=0";
  }

  function initialize(viewer) {
    var options = Array.prototype.slice.call(viewer.querySelectorAll("[data-holodec-model]"));
    var stage = viewer.querySelector("[data-holodec-stage]");
    var title = viewer.querySelector("[data-holodec-title]");
    var description = viewer.querySelector("[data-holodec-description]");
    var external = viewer.querySelector("[data-holodec-external]");

    if (!options.length || !stage || !title || !description || !external) return;

    function selectedOption() {
      return options.filter(function (option) {
        return option.getAttribute("aria-pressed") === "true";
      })[0] || options[0];
    }

    function markFrameLoading(frame) {
      stage.setAttribute("aria-busy", "true");
      stage.setAttribute("aria-label", viewer.dataset.loadingLabel || "Loading 3D viewer");
      frame.addEventListener("load", function () {
        stage.removeAttribute("aria-busy");
        stage.removeAttribute("aria-label");
      }, { once: true });
    }

    function createFrame(option) {
      var frame = document.createElement("iframe");
      frame.className = "holodec-explorer__frame";
      frame.title = option.dataset.modelTitle;
      frame.loading = "lazy";
      frame.allow = "autoplay; fullscreen; xr-spatial-tracking";
      frame.allowFullscreen = true;
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      markFrameLoading(frame);
      frame.src = embedUrl(option.dataset.modelId);
      return frame;
    }

    function updateSelection(option) {
      options.forEach(function (candidate) {
        candidate.setAttribute("aria-pressed", String(candidate === option));
      });
      title.textContent = option.dataset.modelTitle;
      description.textContent = option.dataset.modelDescription;
      external.href = option.dataset.modelUrl;

      var frame = stage.querySelector("iframe");
      if (frame) {
        markFrameLoading(frame);
        frame.title = option.dataset.modelTitle;
        frame.src = embedUrl(option.dataset.modelId);
      } else {
        var poster = stage.querySelector("[data-holodec-poster]");
        if (poster) {
          poster.src = option.dataset.modelPoster;
          poster.alt = option.dataset.modelTitle;
        }
      }
    }

    function loadSelectedModel() {
      stage.replaceChildren(createFrame(selectedOption()));
    }

    options.forEach(function (option) {
      option.addEventListener("click", function () {
        updateSelection(option);
      });
    });

    var initialLoad = viewer.querySelector("[data-holodec-load]");
    if (initialLoad) initialLoad.addEventListener("click", loadSelectedModel);
  }

  document.querySelectorAll("[data-holodec-viewer]").forEach(initialize);
}());
