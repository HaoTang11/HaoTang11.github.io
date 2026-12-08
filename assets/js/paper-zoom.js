(function () {
  var MIN_SCALE = 1;
  var MAX_SCALE = 6;

  function ready(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn);
    } else {
      fn();
    }
  }

  ready(function () {
    var links = document.querySelectorAll(".paper-box-image a");
    if (!links.length) return;

    var overlay = document.createElement("div");
    overlay.className = "paper-zoom";
    overlay.hidden = true;
    overlay.innerHTML =
      '<button type="button" class="paper-zoom__close">Close</button>' +
      '<div class="paper-zoom__stage"><img alt=""></div>' +
      '<p class="paper-zoom__hint">Scroll to zoom · Drag to pan · Esc or Close to return</p>';
    document.body.appendChild(overlay);

    var stage = overlay.querySelector(".paper-zoom__stage");
    var img = stage.querySelector("img");
    var closeBtn = overlay.querySelector(".paper-zoom__close");
    var scale = 1;
    var tx = 0;
    var ty = 0;
    var dragging = false;
    var startX = 0;
    var startY = 0;
    var startTx = 0;
    var startTy = 0;

    function apply() {
      var nw = img.naturalWidth || 0;
      var nh = img.naturalHeight || 0;
      if (nw && nh) {
        var fit = Math.min((window.innerWidth * 0.94) / nw, (window.innerHeight * 0.86) / nh, 1);
        img.style.width = (nw * fit * scale) + "px";
        img.style.height = "auto";
        img.style.maxWidth = "none";
        img.style.maxHeight = "none";
      }
      img.style.transform = "translate(" + tx + "px, " + ty + "px)";
      stage.style.cursor = scale > 1 ? "grab" : "zoom-in";
    }

    function reset() {
      scale = 1;
      tx = 0;
      ty = 0;
      apply();
    }

    function open(href, alt) {
      reset();
      img.alt = alt || "";
      img.onload = function () { apply(); };
      img.src = href;
      if (img.complete) apply();
      overlay.hidden = false;
      document.body.style.overflow = "hidden";
    }

    function close() {
      overlay.hidden = true;
      img.removeAttribute("src");
      document.body.style.overflow = "";
    }

    links.forEach(function (link) {
      link.addEventListener("click", function (event) {
        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();
        open(link.getAttribute("href"), link.querySelector("img") && link.querySelector("img").alt);
      }, true);
    });

    closeBtn.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();
      close();
    });

    overlay.addEventListener("click", function (event) {
      if (event.target === overlay) close();
    });

    overlay.addEventListener("wheel", function (event) {
      if (overlay.hidden) return;
      event.preventDefault();
      var next = scale * (event.deltaY < 0 ? 1.15 : 1 / 1.15);
      next = Math.min(MAX_SCALE, Math.max(MIN_SCALE, next));
      if (next === MIN_SCALE) {
        tx = 0;
        ty = 0;
      }
      scale = next;
      apply();
    }, { passive: false });

    stage.addEventListener("pointerdown", function (event) {
      if (event.button !== 0) return;
      dragging = true;
      startX = event.clientX;
      startY = event.clientY;
      startTx = tx;
      startTy = ty;
      stage.setPointerCapture(event.pointerId);
      stage.style.cursor = "grabbing";
    });

    stage.addEventListener("pointermove", function (event) {
      if (!dragging || scale === MIN_SCALE) return;
      var dx = event.clientX - startX;
      var dy = event.clientY - startY;
      tx = startTx + dx;
      ty = startTy + dy;
      apply();
    });

    function endDrag() {
      dragging = false;
      apply();
    }

    stage.addEventListener("pointerup", endDrag);
    stage.addEventListener("pointercancel", endDrag);

    document.addEventListener("keydown", function (event) {
      if (!overlay.hidden && (event.key === "Escape" || event.key === "Esc")) {
        event.preventDefault();
        close();
      }
    });
  });
})();
