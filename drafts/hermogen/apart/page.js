// Direction 3 — Apart. The stack in the opening and the drawing on the bench are the real SVG, element
// by element. This script only lifts, turns, highlights, and writes attribute values the reader chooses;
// "Put it back" restores what Hermogen wrote.
(function () {
  var D = window.HERMOGEN_DATA, P = window.HERMOGEN_PAGE || {}, root = document.documentElement;
  var mark = D && D.marks[0];

  // ── The stack: lift, turn, pick ──
  var kit = document.getElementById("kit");
  if (kit) {
    var sheets = [].slice.call(kit.querySelectorAll(".sheet[data-part]")), say = document.getElementById("kit-say");
    var ctl = document.getElementById("kit-ctl"), lift = document.getElementById("kit-lift");
    var sayHome = say.innerHTML, rz = -38, rx = 60;
    function setLift(v) { kit.style.setProperty("--lift", v); }
    ctl.hidden = false;
    lift.addEventListener("input", function () { kit.classList.remove("is-settling"); setLift(lift.value / 100); });
    if (!P.still) {   // it arrives flat, as the picture was, and comes apart once
      setLift(0); kit.classList.add("is-settling");
      setTimeout(function () { setLift(1); }, 500);
      setTimeout(function () { kit.classList.remove("is-settling"); }, 2600);
    }
    var drag = null;
    kit.addEventListener("pointerdown", function (e) { if (e.target.closest("input")) return; drag = { x: e.clientX, y: e.clientY, rz: rz, rx: rx, moved: false }; });
    window.addEventListener("pointermove", function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.moved && Math.abs(dx) < 6) { if (Math.abs(dy) > 10) drag = null; return; }   // a vertical swipe stays a scroll
      drag.moved = true; kit.classList.add("is-turning"); kit.classList.remove("is-settling");
      rz = Math.max(-80, Math.min(10, drag.rz + dx * 0.35)); rx = Math.max(38, Math.min(74, drag.rx - dy * 0.2));
      kit.style.setProperty("--rz", rz + "deg"); kit.style.setProperty("--rx", rx + "deg");
    });
    window.addEventListener("pointerup", function () { drag = null; kit.classList.remove("is-turning"); });
    function pick(i) {
      kit.classList.toggle("is-picking", i > 0);
      sheets.forEach(function (s) { s.classList.toggle("is-hot", +s.dataset.part === i); });
      if (i > 0) {
        var el = sheets[i - 1].firstElementChild, name = names[i - 1] || "";
        var src = el.outerHTML.replace(/ xmlns="[^"]*"/, "").replace(/((?:d|points)=")([^"]{40})[^"]{12,}(")/, "$1$2 …$3");
        say.innerHTML = "<b></b><span><code></code></span>"; say.firstChild.textContent = i + " · " + name; say.querySelector("code").textContent = src;
      } else say.innerHTML = sayHome;
    }
    sheets.forEach(function (s) {
      s.addEventListener("pointerenter", function () { if (!drag) pick(+s.dataset.part); }, true);
      s.addEventListener("pointerleave", function () { pick(0); }, true);
    });
  }

  // ── The bench: list and drawing point at each other; three numbers and one colour can be changed ──
  var list = document.getElementById("partlist"), holder = document.getElementById("bench-svg");
  var names = list ? [].map.call(list.querySelectorAll(".part__name"), function (n) { return n.textContent; }) : [];
  if (!list || !holder || !mark) return;
  var svg = holder.querySelector("svg"), srcLine = document.getElementById("bench-src").querySelector("code");
  svg.removeAttribute("width"); svg.removeAttribute("height");
  var parts = window.HermogenParts.read(svg, mark).parts, rows = [].slice.call(list.querySelectorAll(".part"));
  var original = parts.map(function (p) { return { sw: p.el.getAttribute("stroke-width"), fill: p.el.getAttribute("fill"), stroke: p.el.getAttribute("stroke") }; });
  var pinned = 0;
  function source(i) {
    var s = parts[i - 1].el.outerHTML.replace(/ xmlns="[^"]*"/, "").replace(/ class="[^"]*"/, "");
    srcLine.textContent = s.replace(/((?:d|points)=")([^"]{64})[^"]{12,}(")/, "$1$2 …$3");
  }
  function hot(i, show) {
    holder.classList.toggle("is-picking", i > 0);
    parts.forEach(function (p, n) { p.el.classList.toggle("is-hot", n + 1 === i); });
    rows.forEach(function (r) { r.classList.toggle("is-hot", +r.dataset.part === i); });
    if (i > 0 && show !== false) source(i);
  }
  rows.forEach(function (r) {
    var i = +r.dataset.part;
    r.addEventListener("pointerenter", function () { hot(i); });
    r.addEventListener("pointerleave", function () { hot(pinned); });
    r.addEventListener("focus", function () { hot(i); });
    r.addEventListener("blur", function () { hot(pinned); });
    r.addEventListener("click", function () { pinned = pinned === i ? 0 : i; r.setAttribute("aria-pressed", pinned === i ? "true" : "false"); rows.forEach(function (o) { if (o !== r) o.removeAttribute("aria-pressed"); }); hot(pinned); });
  });
  parts.forEach(function (p, n) {
    p.el.addEventListener("pointerenter", function () { hot(n + 1); });
    p.el.addEventListener("pointerleave", function () { hot(pinned); });
  });

  var tune = document.getElementById("tune");
  if (!tune) return;
  tune.hidden = false;
  var sliders = [].slice.call(tune.querySelectorAll('input[type="range"]')), swatches = [].slice.call(tune.querySelectorAll(".swatch"));
  sliders.forEach(function (s) {
    var out = document.getElementById(s.id + "-o"), ids = s.dataset.parts.split(",").map(Number);
    s.addEventListener("input", function () {
      var v = (+s.value).toFixed(2).replace(/\.?0+$/, "");
      ids.forEach(function (i) { parts[i - 1].el.setAttribute("stroke-width", v); });
      out.textContent = v; source(ids[0]);
    });
  });
  function colour(c) {
    parts.forEach(function (p, n) {
      if (original[n].fill === "#bc8a45") p.el.setAttribute("fill", c);
      if (original[n].stroke === "#bc8a45") p.el.setAttribute("stroke", c);
    });
    swatches.forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.colour === c ? "true" : "false"); });
  }
  swatches.forEach(function (b) { b.addEventListener("click", function () { colour(b.dataset.colour); source(5); }); });
  document.getElementById("tune-reset").addEventListener("click", function () {
    parts.forEach(function (p, n) { ["sw", "fill", "stroke"].forEach(function (k) { var a = k === "sw" ? "stroke-width" : k; if (original[n][k] === null) p.el.removeAttribute(a); else p.el.setAttribute(a, original[n][k]); }); });
    sliders.forEach(function (s) { s.value = s.defaultValue; document.getElementById(s.id + "-o").textContent = s.defaultValue; });
    swatches.forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.colour === "#bc8a45" ? "true" : "false"); });
    source(5);
  });

  // The small parts in the ten kits are shown as large as their tile allows.
  [].forEach.call(document.querySelectorAll(".bit"), function (b) {
    try {
      var el = b.firstElementChild, box = el.getBBox(), sw = parseFloat(el.getAttribute("stroke-width")) || 0;
      var pad = Math.max(box.width, box.height) * 0.12 + sw / 2 + 0.6, side = Math.max(box.width, box.height) + 2 * pad;
      b.setAttribute("viewBox", (box.x + box.width / 2 - side / 2).toFixed(2) + " " + (box.y + box.height / 2 - side / 2).toFixed(2) + " " + side.toFixed(2) + " " + side.toFixed(2));
    } catch (e) {}
  });
})();
