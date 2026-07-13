(function () {
  "use strict";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

  if (reducedMotion.matches || !finePointer.matches) {
    return;
  }

  var root = document.documentElement;
  var targetY = window.scrollY;
  var frame = 0;
  var lastWheelAt = 0;
  var acceleration = 1;

  function pageMaximum() {
    return Math.max(0, root.scrollHeight - window.innerHeight);
  }

  function clamp(value, minimum, maximum) {
    return Math.min(maximum, Math.max(minimum, value));
  }

  function canScrollInside(element, delta) {
    var node = element instanceof Element ? element : null;

    while (node && node !== document.body) {
      var style = window.getComputedStyle(node);
      var overflowY = style.overflowY;
      var scrollable = (overflowY === "auto" || overflowY === "scroll") &&
        node.scrollHeight > node.clientHeight + 1;

      if (scrollable) {
        if (delta < 0 && node.scrollTop > 0) return true;
        if (delta > 0 && node.scrollTop + node.clientHeight < node.scrollHeight - 1) return true;
      }
      node = node.parentElement;
    }
    return false;
  }

  function cancelMomentum() {
    if (frame) {
      window.cancelAnimationFrame(frame);
      frame = 0;
    }
    targetY = window.scrollY;
    acceleration = 1;
    root.classList.remove("js-momentum-scroll");
  }

  function animate() {
    var currentY = window.scrollY;
    var distance = targetY - currentY;
    var easing = Math.min(0.21, 0.105 + Math.abs(distance) / 3200);
    var nextY = currentY + distance * easing;

    // Some browsers expose scrollY as whole pixels. Finish when the next
    // eased step would round back to the current position, so the animation
    // cannot linger a few pixels short of its target.
    if (Math.abs(distance) < 0.6 || Math.round(nextY) === Math.round(currentY)) {
      window.scrollTo(0, targetY);
      frame = 0;
      root.classList.remove("js-momentum-scroll");
      return;
    }

    window.scrollTo(0, nextY);
    frame = window.requestAnimationFrame(animate);
  }

  window.addEventListener("wheel", function (event) {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
    var eventElement = event.target instanceof Element ? event.target : null;
    if (eventElement && eventElement.closest("input, textarea, select, button, [contenteditable], [data-native-scroll]")) return;
    if (canScrollInside(event.target, event.deltaY)) return;

    // Trackpads already provide operating-system momentum. Enhance only the
    // larger, stepped deltas produced by a conventional mouse wheel.
    if (event.deltaMode === WheelEvent.DOM_DELTA_PIXEL && Math.abs(event.deltaY) < 40) return;

    var delta = event.deltaY;
    if (event.deltaMode === WheelEvent.DOM_DELTA_LINE) delta *= 16;
    if (event.deltaMode === WheelEvent.DOM_DELTA_PAGE) delta *= window.innerHeight * 0.86;
    delta = clamp(delta, -180, 180);

    var now = performance.now();
    acceleration = now - lastWheelAt < 95 ? Math.min(1.72, acceleration + 0.11) : 1;
    lastWheelAt = now;

    if (!frame) targetY = window.scrollY;
    targetY = clamp(targetY + delta * acceleration, 0, pageMaximum());
    event.preventDefault();

    root.classList.add("js-momentum-scroll");
    if (!frame) frame = window.requestAnimationFrame(animate);
  }, { passive: false });

  window.addEventListener("resize", function () {
    targetY = clamp(targetY, 0, pageMaximum());
  });

  window.addEventListener("keydown", function (event) {
    if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].indexOf(event.key) !== -1) {
      cancelMomentum();
    }
  });

  window.addEventListener("pointerdown", cancelMomentum, { passive: true });
  window.addEventListener("touchstart", cancelMomentum, { passive: true });
  window.addEventListener("hashchange", cancelMomentum);
  reducedMotion.addEventListener("change", function (event) {
    if (event.matches) cancelMomentum();
  });
}());
