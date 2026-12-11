// Direction 2 — Closer. Two panes show the same window of the real input (canvas, one square per
// pixel, no smoothing) and of the real SVG (its viewBox moves; nothing is rasterised by this script).
// The scroll position sets the magnification from ×1 to ×512. The dashed circle, the radius and the
// anchor square are annotations laid over the result, not part of it.
(function () {
  var D = window.HERMOGEN_DATA, P = window.HERMOGEN_PAGE || {};
  var zoom = document.querySelector(".zoom");
  if (!zoom || !D || P.still) return;
  var mark = D.marks[0], N = mark.size;
  var canvas = zoom.querySelector(".pane--px canvas"), ctx = canvas.getContext("2d");
  var vecPane = zoom.querySelector(".pane--vec"), svg = zoom.querySelector(".pane__svg svg"), marks = zoom.querySelector(".pane__marks");
  var mCircle = marks.querySelector(".m-circle"), mAnchor = marks.querySelector(".m-anchor");
  var rLabel = document.getElementById("pane-r"), aBox = document.getElementById("pane-a");
  var zx = document.getElementById("zoom-x"), at = document.getElementById("ruler-at");
  var sayPx = document.getElementById("pane-px-say"), sayVec = document.getElementById("pane-vec-say");
  var caps = [].slice.call(zoom.querySelectorAll(".cap"));
  svg.removeAttribute("width"); svg.removeAttribute("height"); svg.setAttribute("preserveAspectRatio", "none");

  var A = [64, 64], B = [31.35, 61.36], C = [31.35, 57.67];   // whole emblem, clasp centre, the clasp's top anchor point
  var px = null, S = 0, dpr = 1, last = -1, queued = false;
  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function ease(t) { return t * t * (3 - 2 * t); }
  function mix(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }

  var img = new Image();
  img.onload = function () {
    var c = document.createElement("canvas"); c.width = c.height = N;
    var g = c.getContext("2d"); g.drawImage(img, 0, 0);
    px = g.getImageData(0, 0, N, N).data;
    size(); update();
  };
  img.src = mark.png;

  function size() {
    S = canvas.clientWidth; dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = canvas.height = Math.max(1, Math.round(S * dpr)); last = -1;
  }

  function draw(lz) {
    var z = Math.pow(2, lz), w = N / z;
    var c = mix(mix(A, B, ease(clamp((lz - 0.25) / 2.75))), C, ease(clamp((lz - 4.6) / 1.6)));
    var x0 = c[0] - w / 2, y0 = c[1] - w / 2, k = S / w;
    // The PNG: every pixel in view as one flat square.
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, S, S);
    var ix0 = Math.max(0, Math.floor(x0)), iy0 = Math.max(0, Math.floor(y0)), ix1 = Math.min(N - 1, Math.floor(x0 + w)), iy1 = Math.min(N - 1, Math.floor(y0 + w));
    if (k < 3) { ctx.imageSmoothingEnabled = false; ctx.drawImage(img, 0, 0, N, N, -x0 * k, -y0 * k, N * k, N * k); }
    else for (var y = iy0; y <= iy1; y++) for (var x = ix0; x <= ix1; x++) {
      var i = (y * N + x) * 4; ctx.fillStyle = "rgb(" + px[i] + "," + px[i + 1] + "," + px[i + 2] + ")";
      var sx = Math.floor((x - x0) * k), sy = Math.floor((y - y0) * k);
      ctx.fillRect(sx, sy, Math.ceil((x + 1 - x0) * k) - sx, Math.ceil((y + 1 - y0) * k) - sy);
    }
    if (k >= 9) {   // the grid of the file, once its squares are large enough to count
      ctx.strokeStyle = "rgba(255,250,242," + (0.5 * clamp((k - 9) / 14)).toFixed(3) + ")"; ctx.lineWidth = 1; ctx.beginPath();
      for (var gx = ix0; gx <= ix1 + 1; gx++) { var vx = Math.round((gx - x0) * k) + 0.5; ctx.moveTo(vx, 0); ctx.lineTo(vx, S); }
      for (var gy = iy0; gy <= iy1 + 1; gy++) { var vy = Math.round((gy - y0) * k) + 0.5; ctx.moveTo(0, vy); ctx.lineTo(S, vy); }
      ctx.stroke();
    }
    // The SVG: the same window, by moving its viewBox.
    var vb = x0.toFixed(4) + " " + y0.toFixed(4) + " " + w.toFixed(4) + " " + w.toFixed(4);
    svg.setAttribute("viewBox", vb); marks.setAttribute("viewBox", vb);
    var showC = clamp((lz - 3.1) / 0.6), showA = clamp((lz - 7.2) / 0.8), showR = showC * (1 - clamp((lz - 4.5) / 0.4));
    mCircle.style.opacity = showC.toFixed(3); mAnchor.style.opacity = showA.toFixed(3);
    var pw = vecPane.clientWidth / w;
    rLabel.style.opacity = showR.toFixed(3); rLabel.style.transform = "translate(" + ((31.35 - x0) * pw).toFixed(1) + "px," + ((59.5 - y0) * pw).toFixed(1) + "px)";
    aBox.style.opacity = showA.toFixed(3); aBox.style.transform = "translate(" + ((C[0] - x0) * pw).toFixed(1) + "px," + ((C[1] - y0) * pw).toFixed(1) + "px)";
    // Readouts
    zx.textContent = z < 9.5 ? (Math.round(z * 2) / 2).toString() : Math.round(z).toString();
    at.style.left = (lz / 9 * 100).toFixed(2) + "%";
    var n = Math.max(1, Math.round(w));
    sayPx.textContent = n >= N ? "128 × 128 pixels" : n > 1 ? n + " × " + n + " pixels in view" : "one pixel in view";
    sayVec.textContent = lz < 3.3 ? "11 shapes" : lz < 7.4 ? "circle · r 3.69" : "1 of 209 anchor points";
    var on = 0; caps.forEach(function (cap, i) { if (z >= +cap.dataset.z) on = i; });
    caps.forEach(function (cap, i) { cap.classList.toggle("is-on", i === on); });
  }

  function progress() {
    var r = zoom.getBoundingClientRect(), p = clamp(-r.top / Math.max(1, r.height - window.innerHeight));
    return 9 * clamp((p - 0.03) / 0.9);
  }
  function update() {
    queued = false;
    if (!px) return;
    var lz = progress();
    if (Math.abs(lz - last) < 0.002) return;
    last = lz; draw(lz);
  }
  function ask() { if (!queued) { queued = true; requestAnimationFrame(update); } }
  window.addEventListener("scroll", ask, { passive: true });
  window.addEventListener("resize", function () { size(); ask(); });
  if ("ResizeObserver" in window) new ResizeObserver(function () { if (canvas.clientWidth !== S) { size(); ask(); } }).observe(canvas);
})();
