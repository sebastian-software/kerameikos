// Direction 1 — Tesserae. The stage is the real 128 x 128 input, drawn as one stone per pixel, and
// the real SVG Hermogen returned. Scrolling through the four steps moves the stage through four
// states. Colours and positions of the stones are the pixels of the file; the gaps between them and
// the way they fly off are the staging.
(function () {
  var D = window.HERMOGEN_SAMPLES, P = window.HERMOGEN_PAGE || {}, root = document.documentElement;
  var scene = document.querySelector(".scene");
  if (!scene || !D || P.still) return;
  var mark = D.marks[0], N = mark.size;
  var bed = scene.querySelector(".stage__bed"), canvas = scene.querySelector(".stage__stones"), ctx = canvas.getContext("2d");
  var svg = scene.querySelector(".stage__vector svg"), hud = [].slice.call(scene.querySelectorAll(".stage__hud > span")), hudShapes = document.getElementById("hud-shapes");
  var steps = [].slice.call(scene.querySelectorAll(".step"));
  var read = window.HermogenParts.read(svg, mark), parts = read.parts;
  svg.removeAttribute("width"); svg.removeAttribute("height");

  // Anchor points, drawn into the same SVG as small squares (an overlay group, not part of the output).
  var NS = "http://www.w3.org/2000/svg", anchors = document.createElementNS(NS, "g");
  anchors.setAttribute("class", "anchors");
  parts.forEach(function (p) { p.pts.forEach(function (q) { var r = document.createElementNS(NS, "rect"); r.setAttribute("x", (q.x - 0.75).toFixed(2)); r.setAttribute("y", (q.y - 0.75).toFixed(2)); r.setAttribute("width", 1.5); r.setAttribute("height", 1.5); anchors.appendChild(r); }); });
  svg.appendChild(anchors);
  // Strokes draw along their length; pathLength makes the dash arithmetic independent of the real length.
  parts.forEach(function (p) { if (p.stroked) { p.el.setAttribute("pathLength", "1"); p.el.style.strokeDasharray = "1 1"; } });

  var stones = null, S = 0, C = 0, O = 0, OVER = 0.3, dpr = 1, last = -1, queued = false;
  function hash(n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }

  var img = new Image();
  img.onload = function () {
    var c = document.createElement("canvas"); c.width = c.height = N;
    var g = c.getContext("2d"); g.drawImage(img, 0, 0);
    // The colours that were meant are the ones the result uses, plus the paper (data.js, "palette").
    var pal = mark.palette.map(function (h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; });
    var px = g.getImageData(0, 0, N, N).data, pure = pal.map(function () { return []; }), mix = [];
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
      var i = (y * N + x) * 4, r = px[i], gg = px[i + 1], b = px[i + 2], k = -1;
      for (var q = 0; q < pal.length; q++) if (pal[q][0] === r && pal[q][1] === gg && pal[q][2] === b) { k = q; break; }
      var dx = x - N / 2, dy = y - N / 2, rad = Math.hypot(dx, dy) / (N * 0.71), h1 = hash(i + 1), h2 = hash(i + 7), h3 = hash(i + 13);
      var s = { x: x, y: y, col: "rgb(" + r + "," + gg + "," + b + ")", thr: 0.04 + 0.6 * (0.6 * rad + 0.4 * h1), ang: Math.atan2(dy, dx) + (h2 - 0.5) * 1.6, far: 0.25 + 0.75 * h3, spin: (h2 - 0.5) * 5 };
      (k < 0 ? mix : pure[k]).push(s);
    }
    stones = { pure: pure, mix: mix, cols: pal.map(function (c) { return "rgb(" + c.join(",") + ")"; }) };
    size(); update();
  };
  img.src = mark.png;

  function size() {
    S = bed.clientWidth; dpr = Math.min(window.devicePixelRatio || 1, 2);
    // The canvas is larger than the bed (see page.css), so stones can leave the frame.
    C = Math.round(S * (1 + 2 * OVER)); O = S * OVER;
    canvas.width = canvas.height = Math.round(C * dpr); last = -1;
  }
  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function ease(t) { return t * t * (3 - 2 * t); }

  // p runs from 0 to 3: 0 given, 1 read, 2 struck, 3 yours.
  function draw(p) {
    var a = ease(clamp(p)), b = clamp(p - 1), c = ease(clamp(p - 2));
    var cell = S / N, st = cell * 0.84, off = (cell - st) / 2;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, C, C);
    bed.style.backgroundColor = b > 0 ? "rgba(205,194,170," + (1 - ease(clamp(b * 1.6))).toFixed(3) + ")" : "";
    if (b < 1) {
      var wake = clamp(b * 6);   // the dimmed stones take their colour back before they leave
      var group = function (list, col, alpha, grow, reach) {
        ctx.fillStyle = col || "#000";
        for (var i = 0; i < list.length; i++) {
          var s = list[i], t = b > 0 ? clamp((b - s.thr) / 0.34) : 0;
          if (t >= 1) continue;
          if (!col) ctx.fillStyle = s.col;
          var g = grow * (1 - t), w = st * (1 + g);
          if (t === 0) { ctx.globalAlpha = alpha; ctx.fillRect(O + s.x * cell + off - st * g / 2, O + s.y * cell + off - st * g / 2, w, w); continue; }
          var e = t * t, d = e * S * reach * s.far, cx = O + s.x * cell + cell / 2 + Math.cos(s.ang) * d, cy = O + s.y * cell + cell / 2 + Math.sin(s.ang) * d + e * e * S * 0.12, r = s.spin * t;
          var co = Math.cos(r) * dpr, si = Math.sin(r) * dpr;
          ctx.globalAlpha = alpha * (1 - e * t);
          ctx.setTransform(co, si, -si, co, cx * dpr, cy * dpr); ctx.fillRect(-w / 2, -w / 2, w, w);
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }
      };
      var dim = 1 - 0.66 * a * (1 - wake);
      group(stones.pure[0], stones.cols[0], 1 - 0.5 * a * (1 - wake), 0, 0.2);   // the paper
      for (var c2 = 1; c2 < stones.pure.length; c2++) group(stones.pure[c2], stones.cols[c2], dim, 0, 0.5);
      group(stones.mix, null, 1, 0.55 * a * (1 - wake), 0.5);
      ctx.globalAlpha = 1;
    }
    // The real shapes arrive one after another, bottom to top, the way they are stacked in the file.
    var n = parts.length, shown = 0;
    read.background.style.opacity = ease(clamp(b * 1.6));
    parts.forEach(function (part, i) {
      var t = clamp((b - 0.3) / 0.7 * (n + 1.5) - i);
      if (t >= 0.5) shown++;
      if (part.stroked) { part.el.style.opacity = t > 0 ? 1 : 0; part.el.style.strokeDasharray = t < 1 ? "1 1" : "none"; part.el.style.strokeDashoffset = (1 - ease(t)).toFixed(3); }
      else part.el.style.opacity = ease(t).toFixed(3);
    });
    anchors.style.opacity = c.toFixed(3);
    if (hudShapes) hudShapes.textContent = shown;
    var phase = p < 0.5 ? 0 : p < 1.35 ? 1 : p < 2.5 ? 2 : 3;
    hud.forEach(function (el, i) { el.classList.toggle("is-on", i === phase); });
  }

  // Progress: each step owns one unit. Its change begins when the step enters the window from below
  // and is complete when its label has reached reading height (under the pinned stage on a phone).
  var narrow = window.matchMedia("(max-width: 59.9375em)");
  function progress() {
    var vh = window.innerHeight, from = vh * 1.02, to = vh * (narrow.matches ? 0.7 : 0.42), p = 0;
    for (var i = 1; i < steps.length; i++) p += clamp((from - steps[i].getBoundingClientRect().top) / (from - to));
    return p;
  }
  function update() {
    queued = false;
    if (!stones) return;
    var p = progress();
    if (Math.abs(p - last) < 0.0015) return;
    last = p; draw(p);
  }
  function ask() { if (!queued) { queued = true; requestAnimationFrame(update); } }
  window.addEventListener("scroll", ask, { passive: true });
  window.addEventListener("resize", function () { size(); ask(); });
  if ("ResizeObserver" in window) new ResizeObserver(function () { if (bed.clientWidth !== S) { size(); ask(); } }).observe(bed);

  // The ten files: each turns from pixels into its drawing when it comes into view; pointing at one shows the pixels again.
  var floors = [].slice.call(document.querySelectorAll(".floor"));
  if (floors.length && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (!en.isIntersecting) return; en.target.classList.add("is-drawn"); io.unobserve(en.target); });
    }, { threshold: 0.6 });
    floors.forEach(function (f, i) { f.style.setProperty("--fd", (i % 5) * 110 + "ms"); io.observe(f); f.addEventListener("click", function () { f.classList.toggle("is-peek"); }); });
  } else floors.forEach(function (f) { f.classList.add("is-drawn"); });
})();

// V: the file from the stage again, untouched, with three of its numbers and one of its colours to change.
(function () {
    var D = window.HERMOGEN_SAMPLES, mark = D && D.marks[0];
    var holder = document.getElementById("work-svg"), tune = document.getElementById("tune");
    if (!holder || !tune || !mark) return;
    var wsvg = holder.querySelector("svg"), line = document.getElementById("work-src").querySelector("code");
    wsvg.removeAttribute("width"); wsvg.removeAttribute("height");
    var wp = window.HermogenParts.read(wsvg, mark).parts;
    var keep = wp.map(function (p) { return { "stroke-width": p.el.getAttribute("stroke-width"), r: p.el.getAttribute("r"), stroke: p.el.getAttribute("stroke") }; });
    function show(i) { line.textContent = wp[i - 1].el.outerHTML.replace(/ xmlns="[^"]*"/, "").replace(/(d=")([^"]{60})[^"]{12,}(")/, "$1$2 …$3"); }
    var sliders = [].slice.call(tune.querySelectorAll('input[type="range"]')), swatches = [].slice.call(tune.querySelectorAll(".swatch"));
    sliders.forEach(function (sl) {
      var out = document.getElementById(sl.id + "-o"), ids = sl.dataset.parts.split(",").map(Number);
      sl.addEventListener("input", function () {
        var v = (+sl.value).toFixed(2).replace(/\.?0+$/, "");
        ids.forEach(function (i) { wp[i - 1].el.setAttribute(sl.dataset.attr, v); });
        out.textContent = v; show(ids[0]);
      });
    });
    function sea(c) { [3, 4].forEach(function (i) { wp[i - 1].el.setAttribute("stroke", c); }); swatches.forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.colour === c ? "true" : "false"); }); }
    swatches.forEach(function (b) { b.addEventListener("click", function () { sea(b.dataset.colour); show(3); }); });
    document.getElementById("tune-reset").addEventListener("click", function () {
      wp.forEach(function (p, n) { Object.keys(keep[n]).forEach(function (a) { if (keep[n][a] !== null) p.el.setAttribute(a, keep[n][a]); }); });
      sliders.forEach(function (sl) { sl.value = sl.defaultValue; document.getElementById(sl.id + "-o").textContent = sl.defaultValue; });
      swatches.forEach(function (b) { b.setAttribute("aria-pressed", b === swatches[0] ? "true" : "false"); });
      show(1);
    });
    tune.hidden = false;
  })();
