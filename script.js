// Parallax field of floating enchantment-table glyphs.
// Each layer drifts at a different rate while scrolling (parallax depth),
// and every glyph also gently bobs/rotates in place via CSS animation.
(function () {
  "use strict";

  var field = document.querySelector(".glyph-field");
  if (!field) return;

  var reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // Characters are rendered through the Minecraft Enchantment font,
  // which maps ordinary letters to single enchanted glyph symbols.
  var CHARS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

  var layers = [
    { depth: 0.03, count: 7, minSize: 14, maxSize: 20, minOpacity: 0.12, maxOpacity: 0.2 },
    { depth: 0.07, count: 6, minSize: 20, maxSize: 30, minOpacity: 0.18, maxOpacity: 0.28 },
    { depth: 0.14, count: 5, minSize: 28, maxSize: 42, minOpacity: 0.25, maxOpacity: 0.38 }
  ];

  function rand(min, max) {
    return Math.random() * (max - min) + min;
  }

  var layerEls = [];

  layers.forEach(function (layer) {
    var layerEl = document.createElement("div");
    layerEl.className = "glyph-layer";
    layerEl.dataset.depth = String(layer.depth);

    for (var i = 0; i < layer.count; i++) {
      var glyph = document.createElement("span");
      glyph.className = "glyph";
      glyph.textContent = CHARS.charAt(
        Math.floor(Math.random() * CHARS.length)
      );
      glyph.style.left = rand(0, 96) + "%";
      glyph.style.top = rand(0, 96) + "%";
      glyph.style.fontSize = rand(layer.minSize, layer.maxSize) + "px";
      glyph.style.opacity = String(rand(layer.minOpacity, layer.maxOpacity));
      glyph.style.setProperty("--drift-x", rand(10, 40) + "px");

      if (!reduceMotion) {
        var duration = rand(16, 32);
        glyph.style.animationDuration = duration + "s";
        // Negative delay starts each glyph mid-cycle so they don't all sync up.
        glyph.style.animationDelay = "-" + rand(0, duration) + "s";
      }

      layerEl.appendChild(glyph);
    }

    field.appendChild(layerEl);
    layerEls.push(layerEl);
  });

  if (reduceMotion) return;

  var ticking = false;

  function updateParallax() {
    var scrollY = window.scrollY || window.pageYOffset;
    layerEls.forEach(function (layerEl) {
      var depth = parseFloat(layerEl.dataset.depth);
      layerEl.style.transform = "translateY(" + -(scrollY * depth) + "px)";
    });
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        window.requestAnimationFrame(updateParallax);
        ticking = true;
      }
    },
    { passive: true }
  );

  updateParallax();
})();
