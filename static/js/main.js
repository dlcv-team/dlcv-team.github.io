/* Project page interactions: steering slider, video graceful-upgrade, BibTeX copy. */
(function () {
  "use strict";

  /* ---- Steering slider ----
     7 frames span the 5th–95th percentile of the training steering distribution.
     Frame images live at static/images/steer/steer_{0..6}.jpg (rendered on Modal). */
  var STEER_VALUES = [-0.285, -0.190, -0.095, 0.000, 0.072, 0.143, 0.214];
  var range = document.getElementById("steer-range");
  var frame = document.getElementById("steer-frame");
  var valEl = document.getElementById("steer-val");

  function fmt(v) {
    return (v >= 0 ? "+" : "−") + Math.abs(v).toFixed(2);
  }
  function updateSteer() {
    var i = parseInt(range.value, 10);
    var v = STEER_VALUES[i];
    if (valEl) valEl.textContent = "steer = " + fmt(v);
    if (frame) {
      var next = "static/images/steer/steer_" + i + ".jpg";
      // Only swap if the frame actually exists; otherwise keep current image.
      var probe = new Image();
      probe.onload = function () { frame.src = next; frame.style.objectFit = "cover"; };
      probe.src = next;
    }
  }
  if (range) {
    range.addEventListener("input", updateSteer);
    updateSteer();
  }

  /* ---- Video graceful upgrade ----
     Each <video> starts hidden with a sibling fallback (img or .video-placeholder).
     If the source loads, reveal the video and hide the fallback. */
  document.querySelectorAll("video source").forEach(function (src) {
    var video = src.parentElement;
    video.addEventListener("loadeddata", function () {
      video.style.display = "block";
      // hide the immediate fallback sibling (img or placeholder)
      var sib = video.nextElementSibling;
      if (sib && (sib.tagName === "IMG" || sib.classList.contains("video-placeholder"))) {
        sib.style.display = "none";
      }
      var fb = document.getElementById(video.id + "-fallback");
      if (fb) fb.style.display = "none";
    });
    // Kick the network request (autoplay+muted should already do this).
    video.load();
  });

  /* ---- BibTeX copy ---- */
  var copyBtn = document.getElementById("copy-bib");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var text = document.getElementById("bibtex-block").innerText;
      navigator.clipboard.writeText(text).then(function () {
        var prev = copyBtn.textContent;
        copyBtn.textContent = "Copied!";
        setTimeout(function () { copyBtn.textContent = prev; }, 1600);
      });
    });
  }
})();
