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
  var isDesktop = window.matchMedia("(min-width: 900px)").matches;

  // Characters are rendered through the Minecraft Enchantment font,
  // which maps ordinary letters to single enchanted glyph symbols.
  var CHARS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

  var layers = [
    { depth: 0.03, count: isDesktop ? 11 : 8, minSize: 14, maxSize: isDesktop ? 24 : 20, minOpacity: 0.12, maxOpacity: 0.2 },
    { depth: 0.07, count: isDesktop ? 10 : 7, minSize: 20, maxSize: isDesktop ? 40 : 30, minOpacity: 0.18, maxOpacity: 0.28 },
    { depth: 0.14, count: isDesktop ? 8 : 6, minSize: 28, maxSize: isDesktop ? 60 : 42, minOpacity: 0.25, maxOpacity: 0.38 }
  ];

  // Desktop screens get an extra sparse layer of larger glyphs for more dramatic depth.
  if (isDesktop) {
    layers.push({ depth: 0.22, count: 4, minSize: 55, maxSize: 90, minOpacity: 0.12, maxOpacity: 0.22 });
  }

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

// Animated starry night sky behind the header title.
(function () {
  "use strict";

  var sky = document.querySelector(".header-stars");
  if (!sky) return;

  var reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  function rand(min, max) {
    return Math.random() * (max - min) + min;
  }

  var STAR_COUNT = 55;
  for (var i = 0; i < STAR_COUNT; i++) {
    var star = document.createElement("span");
    star.className = "star";
    var size = rand(1, 3);
    star.style.left = rand(0, 100) + "%";
    star.style.top = rand(0, 100) + "%";
    star.style.width = size + "px";
    star.style.height = size + "px";
    if (!reduceMotion) {
      var duration = rand(1.5, 4.5);
      star.style.animationDuration = duration + "s";
      star.style.animationDelay = "-" + rand(0, duration) + "s";
    }
    sky.appendChild(star);
  }

  if (reduceMotion) return;

  var SHOOTING_STAR_COUNT = 2;
  for (var j = 0; j < SHOOTING_STAR_COUNT; j++) {
    var shootingStar = document.createElement("span");
    shootingStar.className = "shooting-star";
    shootingStar.style.left = rand(0, 60) + "%";
    shootingStar.style.top = rand(0, 40) + "%";
    var duration2 = rand(7, 14);
    shootingStar.style.animationDuration = duration2 + "s";
    shootingStar.style.animationDelay = "-" + rand(0, duration2) + "s";
    sky.appendChild(shootingStar);
  }
})();

