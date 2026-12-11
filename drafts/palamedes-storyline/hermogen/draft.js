/* Hermogen page draft. Small enhancements only; the page is complete without this file.
   Nothing here runs per scroll frame: things are revealed once, by IntersectionObserver. */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1 — The cut between the picture you sent and the SVG you get back.
  var stage = document.getElementById("compare");
  var cut = document.getElementById("cut");
  if (stage && cut) {
    var setCut = function () { stage.style.setProperty("--cut", cut.value + "%"); };
    cut.addEventListener("input", setCut);
    setCut();
  }

  // 2 — Two attributes of one real element, written live.
  var svg = document.getElementById("cam");
  var sw = document.getElementById("k-sw"), rx = document.getElementById("k-rx"), reset = document.getElementById("k-reset");
  if (svg && sw && rx) {
    var outlines = svg.querySelectorAll("[data-outline]");
    var body = svg.querySelector("[data-body]");
    var first = { sw: sw.value, rx: rx.value };
    var fmt = function (v) { return String(Math.round(parseFloat(v) * 100) / 100); };
    var write = function () {
      outlines.forEach(function (el) { el.setAttribute("stroke-width", sw.value); });
      if (body) body.setAttribute("rx", rx.value);
      document.getElementById("o-sw").textContent = fmt(sw.value);
      document.getElementById("o-rx").textContent = fmt(rx.value);
      document.getElementById("v-sw").textContent = fmt(sw.value);
      document.getElementById("v-rx").textContent = fmt(rx.value);
    };
    sw.addEventListener("input", write);
    rx.addEventListener("input", write);
    if (reset) reset.addEventListener("click", function () { sw.value = first.sw; rx.value = first.rx; write(); });
  }

  // 3 — Reveal once when something comes into view.
  var targets = document.querySelectorAll(".reveal, .arc, .bars");
  if (reduce || !("IntersectionObserver" in window)) {
    targets.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -12% 0px" });
    targets.forEach(function (el) { io.observe(el); });
  }

  // 4 — A bubble closes when another one opens (the popover attribute does this natively);
  // Escape and a click outside are native as well. Nothing to add.
})();
