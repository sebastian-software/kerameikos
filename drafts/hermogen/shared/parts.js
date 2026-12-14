// Reads the real SVG Hermogen wrote (already in the DOM) into a list of its parts: the element,
// what kind it is, and where its anchor points lie. Positions come from the SVG itself. The number
// of points per part is the billing module's count (data.js, "parts"); where the exporter split one
// arc into equal sub-arcs for numerical reasons, the extra vertices are merged again, which
// reproduces that count for the Hermogen emblem exactly (209).
window.HermogenParts = (function () {
  function centre(p0, p1, r, large, sweep) {
    var dx = (p0.x - p1.x) / 2, dy = (p0.y - p1.y) / 2, d2 = dx * dx + dy * dy;
    if (!d2) return null;
    var s = Math.sqrt(Math.max(0, r * r - d2) / d2) * (large !== sweep ? 1 : -1);
    return { x: s * dy + (p0.x + p1.x) / 2, y: -s * dx + (p0.y + p1.y) / 2 };
  }
  function dist(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }
  function pathPoints(d) {
    var toks = d.match(/[MLCAZ]|-?[\d.]+/g) || [], need = { M: 2, L: 2, C: 6, A: 7 }, out = [], pts = [], prev = null, i = 0;
    function close(closed) {
      if (!pts.length) return;
      if (closed && pts.length > 1 && dist(pts[0], pts[pts.length - 1]) < 1e-6) pts.pop();
      out = out.concat(pts); pts = [];
    }
    while (i < toks.length) {
      var c = toks[i++];
      if (c === "Z") { close(true); prev = null; continue; }
      if (c === "M") close(false);
      var a = toks.slice(i, i + need[c]).map(Number); i += need[c];
      var to = { x: a[a.length - 2], y: a[a.length - 1] }, cur = null;
      if (c === "A" && pts.length) cur = { r: a[0], sweep: a[4], c: centre(pts[pts.length - 1], to, a[0], a[3], a[4]), chord: dist(pts[pts.length - 1], to) };
      if (cur && prev && cur.r === prev.r && cur.sweep === prev.sweep && cur.c && prev.c && dist(cur.c, prev.c) < 0.08 && Math.abs(cur.chord - prev.chord) < 0.08) pts[pts.length - 1] = to;
      else pts.push(to);
      prev = cur;
    }
    close(false);
    return out;
  }
  function num(el, name) { return parseFloat(el.getAttribute(name)) || 0; }
  function points(el) {
    var t = el.tagName.toLowerCase(), p = [];
    if (t === "circle" || t === "ellipse") {
      var cx = num(el, "cx"), cy = num(el, "cy"), rx = t === "circle" ? num(el, "r") : num(el, "rx"), ry = t === "circle" ? rx : num(el, "ry");
      p = [{ x: cx + rx, y: cy }, { x: cx, y: cy + ry }, { x: cx - rx, y: cy }, { x: cx, y: cy - ry }];
    } else if (t === "rect") {
      var x = num(el, "x"), y = num(el, "y"), w = num(el, "width"), h = num(el, "height");
      p = [{ x: x, y: y }, { x: x + w, y: y }, { x: x + w, y: y + h }, { x: x, y: y + h }];
    } else if (t === "line") {
      p = [{ x: num(el, "x1"), y: num(el, "y1") }, { x: num(el, "x2"), y: num(el, "y2") }];
    } else if (t === "polygon" || t === "polyline") {
      p = el.getAttribute("points").trim().split(/\s+/).map(function (s) { var q = s.split(","); return { x: +q[0], y: +q[1] }; });
    } else if (t === "path") {
      p = pathPoints(el.getAttribute("d"));
    }
    var m = el.transform && el.transform.baseVal.numberOfItems ? el.transform.baseVal.consolidate().matrix : null;
    if (m) p = p.map(function (q) { return { x: m.a * q.x + m.c * q.y + m.e, y: m.b * q.x + m.d * q.y + m.f }; });
    return p;
  }
  // svg: the root element of a Hermogen result in the DOM. meta: the mark's entry from data.js.
  function read(svg, meta) {
    // The exporter groups neighbours of one colour in a <g>; the parts are the shapes inside, in file order.
    var els = [].slice.call(svg.querySelectorAll("circle, ellipse, rect, line, polygon, polyline, path"));
    var bg = els.shift();   // the first rect is the canvas background, not a part
    return {
      background: bg,
      parts: els.map(function (el, i) {
        var m = meta && meta.parts && meta.parts[i];
        return { el: el, index: i, tag: el.tagName.toLowerCase(), kind: m ? m.kind : el.tagName, nodes: m ? m.nodes : null, pts: points(el),
                 stroked: el.getAttribute("fill") === "none" && el.hasAttribute("stroke") };
      })
    };
  }
  return { read: read };
})();
