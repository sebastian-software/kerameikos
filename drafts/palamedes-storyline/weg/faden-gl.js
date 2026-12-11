// Draft experiment: the thread drawn by a WebGL shader in three organic variants.
// ?faden=garn | tusche | strom switches it on; without the parameter the SVG thread stays as it is.
// One canvas, one context, hand-written GLSL. The canvas lies in the document (about two windows high)
// and scrolls natively; it is moved and redrawn before the visible area reaches its edge.
// Geometry is read from the DOM: the curve paths and the rails are sampled into ribbons that carry arc
// length and a cross coordinate, so only ribbon pixels are shaded.
(function () {
  "use strict";
  var MODES = ["svg", "garn", "tusche", "strom"];
  var LABEL = { svg: "SVG", garn: "Garn", tusche: "Tusche", strom: "Strom" };
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var mode = "svg", gl = null, canvas = null, progs = {}, buf = null, runs = [], vertCount = 0;
  var top = 0, cssH = 0, cssW = 0, dpr = 1, front = 0, minFront = 0, raf = 0, lastT = 0, lastDraw = 0, t0 = performance.now();
  var needsBuild = true, lost = false, panel = null, note = null, soft = false;

  // ── shaders ──────────────────────────────────────────────────────────────
  var VERT = "attribute vec2 aPos; attribute vec3 aSTR; attribute vec3 aCol; uniform vec2 uOrigin, uView;" +
    "varying float vS, vT, vR; varying vec3 vCol;" +
    "void main(){ vS=aSTR.x; vT=aSTR.y; vR=aSTR.z; vCol=aCol; vec2 p=(aPos-uOrigin)/uView; gl_Position=vec4(p.x*2.-1., 1.-p.y*2., 0., 1.); }";
  var HEAD = "precision highp float; varying float vS, vT, vR; varying vec3 vCol; uniform float uFront, uTime, uW;" +
    "float hash(float n){ return fract(sin(n)*43758.5453123); }" +
    "float hash2(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }" +
    "float noise(float x){ float i=floor(x), f=fract(x); f=f*f*(3.-2.*f); return mix(hash(i),hash(i+1.),f); }" +
    "float noise2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash2(i),hash2(i+vec2(1.,0.)),f.x), mix(hash2(i+vec2(0.,1.)),hash2(i+vec2(1.,1.)),f.x), f.y); }";
  var FRAG = {
    // Spun yarn: three strands twisted around each other, a little fuzz. Near the drawing front it is
    // still fleece: loose fibres that close into the twist as the front moves on.
    garn: HEAD + "void main(){ float d=uFront-vR; if(d<-90.) discard; float x=vT*uW;" +
      "float u=smoothstep(10.,210.,d); float a=0.; vec3 col=vCol;" +
      "float tw=vS*0.21-uTime*0.16; float amp=mix(8.5,1.55,u);" +
      "float thick=mix(0.75,1.3,u)*(1.+0.22*(noise(vS*0.035)-.5));" +
      "float best=-2.;" +
      "for(int k=0;k<3;k++){ float fk=float(k); float ph=tw+fk*2.0944;" +
      "  float cx=sin(ph)*amp+(1.-u)*(noise(vS*0.016+fk*7.3+uTime*0.12)-.5)*20.;" +
      "  float depth=cos(ph); float sa=smoothstep(thick+0.7,thick-0.35,abs(x-cx));" +
      "  float ends=smoothstep(0.,26.,d+fk*22.-20.);" +                       // each strand ends a little differently
      "  sa*=ends; if(sa>0.01 && depth>best){ best=depth; col=vCol*(0.74+0.26*(depth*.5+.5)); } a=max(a,sa); }" +
      // fleece: fine loose fibres around the front
      "for(int j=0;j<7;j++){ float fj=float(j); float spread=mix(17.,2.4,u);" +
      "  float fx=(noise(vS*0.021+fj*13.1+uTime*(0.07+0.02*fj))-.5)*2.*spread+sin(vS*0.05+fj)*1.5*(1.-u);" +
      "  float fa=smoothstep(1.05,0.25,abs(x-fx))*(0.62-0.5*u)*smoothstep(-60.+hash(fj*3.7)*80.,-20.+hash(fj*3.7)*80.,d);" +
      "  if(fa>a){ col=mix(col,vCol,0.6); } a=max(a,fa); }" +
      // fuzz: short hairs standing off the spun yarn
      "float cell=floor(vS/7.); float loc=fract(vS/7.); float h=hash(cell*1.73); float side=h>.5?1.:-1.;" +
      "float len=2.5+hash(cell*9.1)*7.5; float hx=side*(1.4+loc*len);" +
      "float hair=step(0.42,hash(cell*4.7))*smoothstep(0.75,0.15,abs(x-hx))*(1.-loc)*0.55*u;" +
      "a=max(a,hair);" +
      "a*=smoothstep(-70.,-30.,d)+step(0.,d); a=clamp(a,0.,1.); gl_FragColor=vec4(col*a,a); }",
    // Ink: a brush stroke with bleeding edges and pigment grain. The front is wet and blooms; behind it
    // the stroke dries and stands still.
    tusche: HEAD + "void main(){ float d=uFront-vR; float x=vT*uW;" +
      "float wet=1.-smoothstep(0.,260.,d);" +
      "float w=2.3+2.0*(noise(vS*0.012)-.5)+0.9*(noise(vS*0.07)-.5); w*=1.+wet*1.9; w*=sqrt(clamp((d+4.)/46.,0.,1.));" +
      "float edge=(noise2(vec2(vS*0.085,x*0.33))-.5)*(1.8+wet*6.5)+(noise2(vec2(vS*0.42,x*0.9))-.5)*0.9;" +
      "float dist=abs(x+(noise(vS*0.007)-.5)*2.2)-(w+edge);" +
      "float soft=0.85+wet*4.8; float a=smoothstep(soft,-soft*0.45,dist);" +
      "float halo=smoothstep(8.+wet*11.,0.,dist)*(0.16+0.5*wet)*(0.55+0.9*noise2(vec2(vS*0.045,x*0.21)));" +
      "a=max(a,halo*(1.-a)+a*0.999);" +
      "float g=noise2(vec2(vS,x)*1.9); float g2=noise2(vec2(vS,x)*0.6); a*=(0.72+0.42*g)*(0.86+0.26*g2);" +
      "float rim=smoothstep(1.5,0.,abs(dist+0.7))*(1.-wet); vec3 col=vCol*(1.-0.2*rim+0.1*wet);" +
      "a*=1.-wet*0.3*(noise2(vec2(vS*0.05-uTime*0.45,x*0.2+uTime*0.1))-.35);" +
      "float fe=d+(noise2(vec2(x*0.22,uTime*0.35+vS*0.01))-.5)*14.-abs(x)*0.9; a*=smoothstep(-6.,10.,fe);" +
      "a=clamp(a,0.,1.)*0.95; gl_FragColor=vec4(col*a,a); }",
    // Stream: no line at all. Fine fibres drift along the path, denser in the middle, loose at the edges.
    strom: HEAD + "void main(){ float d=uFront-vR; if(d<-60.) discard; float x=vT*uW; float a=0.;" +
      "for(int i=0;i<13;i++){ float li=float(i); float lane=(li+.5)/13.*2.-1.;" +
      "  float speed=24.+34.*hash(li*3.1); float cl=30.+46.*hash(li*5.7);" +
      "  float sx=(vS-uTime*speed)/cl+hash(li)*10.; float cell=floor(sx); float f=fract(sx);" +
      "  float r=hash(cell*1.31+li*17.);" +
      "  float lx=sign(lane)*pow(abs(lane),1.6)*uW*0.82+(noise(vS*0.013+li*4.+uTime*0.05)-.5)*6.+(r-.5)*4.;" +
      "  float sl=0.34+0.5*hash(cell*2.17+li); float al=smoothstep(0.,0.14,f)*smoothstep(sl,sl-0.16,f);" +
      "  float th=0.55+0.5*hash(cell+li*1.9); float la=smoothstep(th+0.55,th-0.25,abs(x-lx));" +
      "  float keep=step(abs(lane)*0.75,r+0.22);" +
      "  a+=al*la*keep*(1.-0.5*abs(lane)); }" +
      "a*=smoothstep(-55.,45.,d); a=clamp(a,0.,1.)*0.92; gl_FragColor=vec4(vCol*a,a); }"
  };
  var WIDTH = { garn: 24, tusche: 26, strom: 24 };       // half width of the ribbon in CSS px
  var IDLE = { garn: 90, tusche: 110, strom: 33 };       // ms between frames when nothing but the idle motion happens

  // ── geometry from the DOM ────────────────────────────────────────────────
  function rgb(str) { var m = (str || "").match(/[\d.]+/g) || [181, 82, 46]; return [m[0] / 255, m[1] / 255, m[2] / 255]; }
  var CLAY = rgb("181,82,46"), LIGHT = rgb("243,183,147");
  function pageRect(el) { var r = el.getBoundingClientRect(); return { l: r.left + scrollX, t: r.top + scrollY, r: r.right + scrollX, b: r.bottom + scrollY, el: el }; }
  function shown(el) { var r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).display !== "none"; }

  function collect() {
    var lines = [];   // {pts:[[x,y]...], col, el, rev:null|fn, kind}
    // curves between two stops
    [].forEach.call(document.querySelectorAll(".bridge__line"), function (svg) {
      if (!shown(svg.parentNode)) return;
      var path = svg.querySelector("path"); var m = svg.getScreenCTM(); if (!path || !m) return;
      var col = rgb(getComputedStyle(path).stroke);
      var subs = path.getAttribute("d").split(/(?=M)/).map(function (s) { return s.trim(); }).filter(Boolean);
      var group = [];
      subs.forEach(function (d) {
        var p = document.createElementNS("http://www.w3.org/2000/svg", "path"); p.setAttribute("d", d); svg.appendChild(p);
        var len = p.getTotalLength(), pts = [], prev = null, pix = 0, n = 240;
        for (var i = 0; i <= n; i++) { var q = p.getPointAtLength(len * i / n); var x = m.a * q.x + m.c * q.y + m.e + scrollX, y = m.b * q.x + m.d * q.y + m.f + scrollY; if (prev) pix += Math.hypot(x - prev[0], y - prev[1]); prev = [x, y]; pts.push([x, y]); }
        svg.removeChild(p);
        group.push({ pts: resample(pts, 5), col: col, el: svg, kind: "curve" });
      });
      group.forEach(function (g, i) { g.group = group; g.stem = group.length > 1 && i === group.length - 1; lines.push(g); });
    });
    // straight runs
    var rails = [].slice.call(document.querySelectorAll(".rail"));
    var drop = document.querySelector(".opening__drop"); if (drop) rails.unshift(drop);
    rails.forEach(function (el) {
      if (!shown(el)) return;
      var r = pageRect(el), cx = (r.l + r.r) / 2, pts = [];
      for (var y = r.t; y < r.b; y += 5) pts.push([cx + 0.62 * Math.sin((y - r.t) / 260 * 6.2832), y]);
      pts.push([cx + 0.62 * Math.sin((r.b - r.t) / 260 * 6.2832), r.b]);
      lines.push({ pts: pts, col: el.closest(".fired, .arrival, .close") ? LIGHT : CLAY, el: el, kind: "rail" });
    });
    // the sentence crossing four posts at the hinge
    var cross = document.querySelector(".crossings__thread");
    if (cross && shown(cross)) {
      var c = pageRect(cross), pts = [];
      if (c.r - c.l > c.b - c.t) { var cy = (c.t + c.b) / 2; for (var x = c.l; x <= c.r; x += 5) pts.push([x, cy]); lines.push({ pts: pts, col: LIGHT, el: cross, kind: "cross", rev: function (p) { return cy - 0.14 * (c.r - c.l) + (p[0] - c.l) * 0.28; } }); }
      else { var cx2 = (c.l + c.r) / 2; for (var y2 = c.t; y2 <= c.b; y2 += 5) pts.push([cx2, y2]); lines.push({ pts: pts, col: LIGHT, el: cross, kind: "cross" }); }
    }
    return lines;
  }
  function resample(pts, step) {
    var out = [pts[0]], acc = 0;
    for (var i = 1; i < pts.length; i++) {
      var a = pts[i - 1], b = pts[i], seg = Math.hypot(b[0] - a[0], b[1] - a[1]);
      while (acc + seg >= step) { var k = (step - acc) / seg; a = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; out.push(a); seg = Math.hypot(b[0] - a[0], b[1] - a[1]); acc = 0; }
      acc += seg;
    }
    out.push(pts[pts.length - 1]); return out;
  }
  // What lies above the thread: the thread passes behind these, so the ribbon is cut at their edges.
  var OCCLUDERS = ".stop__tag, .tag, .photo img, .opening__photo img, .carriers__photo img, .weighed__band img, .wax pre, .sheet, .note, .screen, .slip, .card, .plaque, .hem li:not(:first-child), .nofit__tag, .namenote img, .fired, .weave";
  function occluders() {
    var list = [].map.call(document.querySelectorAll(OCCLUDERS), function (el) { return shown(el) ? pageRect(el) : null; }).filter(Boolean);
    var shore = 30;
    [].forEach.call(document.querySelectorAll(".arrival, .close"), function (el) { var r = pageRect(el); if (el.classList.contains("arrival")) { r.t += shore; r.b -= shore; } list.push(r); });
    // the wooden rails the sample cards hang from are pseudo-elements: derive them from the cards
    var cards = document.querySelector(".cards");
    if (cards && shown(cards)) { var cr = pageRect(cards), rem = parseFloat(getComputedStyle(root).fontSize), seen = {}; [].forEach.call(cards.children, function (li) { var r = pageRect(li), key = Math.round(r.t / 20); if (seen[key]) return; seen[key] = 1; list.push({ l: cr.l - 30, r: cr.r + 30, t: r.t - 1.5 * rem, b: r.t - 0.9 * rem, el: cards }); }); }
    return list;
  }
  function build() {
    needsBuild = false;
    var lines = collect(), occ = occluders(), W = WIDTH[mode] || 24;
    var dropEl = document.querySelector(".opening__drop"); minFront = dropEl ? pageRect(dropEl).b + 4 : 0;
    // arc length that continues along the whole thread: s = y + the extra length the curves have added so far
    lines.sort(function (a, b) { return a.pts[0][1] - b.pts[0][1]; });
    var extra = 0, done = [];
    lines.forEach(function (ln) {
      var len = 0; for (var i = 1; i < ln.pts.length; i++) len += Math.hypot(ln.pts[i][0] - ln.pts[i - 1][0], ln.pts[i][1] - ln.pts[i - 1][1]);
      ln.len = len;
      if (ln.kind === "curve") {
        var g = ln.group;
        if (done.indexOf(g) < 0) { done.push(g); g.base = g[0].pts[0][1] + extra; var first = g[0], last = g[g.length - 1]; var chain = g.length > 1 ? null : first; g.first = first; g.pending = true; }
        ln.s0 = ln.stem ? g.base + (g.first.len || 0) : g.base;
        if (g.pending && ln === g[g.length - 1]) { var total = g.length > 1 ? g.first.len + ln.len : ln.len; var y0 = g[0].pts[0][1], y1 = ln.pts[ln.pts.length - 1][1]; extra += total - (y1 - y0); g.pending = false; }
      } else if (ln.kind === "cross" && ln.rev) ln.s0 = ln.pts[0][0];
      else ln.s0 = ln.pts[0][1] + extra;
    });
    var data = []; runs = [];
    lines.forEach(function (ln) {
      var mine = occ.filter(function (o) { return !o.el.contains(ln.el) && o.b > ln.pts[0][1] - 40 && o.t < ln.pts[ln.pts.length - 1][1] + 40 || (ln.kind === "cross" && !o.el.contains(ln.el) && o.b > ln.pts[0][1] - 4 && o.t < ln.pts[0][1] + 4); });
      var hidden = function (p) { for (var i = 0; i < mine.length; i++) { var o = mine[i]; if (p[0] > o.l && p[0] < o.r && p[1] > o.t && p[1] < o.b) return true; } return false; };
      var s = ln.s0, cur = null, pts = ln.pts;
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i]; if (i) s += Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]);
        if (hidden(p)) { if (cur) { finish(cur); cur = null; } continue; }
        var a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], tx = b[0] - a[0], ty = b[1] - a[1], tl = Math.hypot(tx, ty) || 1; tx /= tl; ty /= tl;
        if (!cur) cur = { first: data.length / 8, n: 0, y0: p[1], y1: p[1], x0: p[0], x1: p[0] };
        var r = ln.rev ? ln.rev(p) : p[1];
        data.push(p[0] - ty * W, p[1] + tx * W, s, -1, r, ln.col[0], ln.col[1], ln.col[2], p[0] + ty * W, p[1] - tx * W, s, 1, r, ln.col[0], ln.col[1], ln.col[2]);
        cur.n += 2; cur.y0 = Math.min(cur.y0, p[1]); cur.y1 = Math.max(cur.y1, p[1]);
      }
      if (cur) finish(cur);
    });
    function finish(c) { if (c.n >= 4) runs.push(c); }
    vertCount = data.length / 8;
    gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
  }

  // ── WebGL ────────────────────────────────────────────────────────────────
  function compile(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; }
  function program(name) {
    if (progs[name]) return progs[name];
    var p = gl.createProgram(); gl.attachShader(p, compile(gl.VERTEX_SHADER, VERT)); gl.attachShader(p, compile(gl.FRAGMENT_SHADER, FRAG[name]));
    gl.bindAttribLocation(p, 0, "aPos"); gl.bindAttribLocation(p, 1, "aSTR"); gl.bindAttribLocation(p, 2, "aCol"); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    var u = {}; ["uOrigin", "uView", "uFront", "uTime", "uW"].forEach(function (n) { u[n] = gl.getUniformLocation(p, n); });
    return (progs[name] = { p: p, u: u });
  }
  function initGL() {
    if (!canvas) {
      canvas = document.createElement("canvas"); canvas.className = "faden-canvas"; canvas.setAttribute("aria-hidden", "true"); document.body.appendChild(canvas);
      canvas.addEventListener("webglcontextlost", function (e) { e.preventDefault(); lost = true; cancelAnimationFrame(raf); raf = 0; root.classList.remove("faden-gl"); });
      canvas.addEventListener("webglcontextrestored", function () { lost = false; progs = {}; gl = null; if (mode !== "svg" && setupContext()) { root.classList.add("faden-gl"); needsBuild = true; wake(); } });
    }
    return setupContext();
  }
  function setupContext() {
    try { gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: true, powerPreference: "low-power" }); } catch (e) { gl = null; }
    if (!gl) return false;
    // Software rendering (no GPU) presents a canvas of this size far too slowly: stay with the SVG thread there.
    var dbg = gl.getExtension("WEBGL_debug_renderer_info"), rend = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : "";
    soft = /swiftshader|llvmpipe|software|basic render/i.test(rend);
    if (soft && !/[?&]faden-soft\b/.test(location.search)) { gl = null; return false; }
    buf = gl.createBuffer(); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.disable(gl.DEPTH_TEST);
    try { program(mode); } catch (e) { console.warn("faden-gl: " + e.message); gl = null; return false; }
    return true;
  }
  function place() {
    var vh = window.innerHeight, docH = root.scrollHeight;
    cssW = root.clientWidth; cssH = Math.min(Math.ceil(vh * 2), docH);
    top = Math.max(0, Math.min(docH - cssH, Math.round(window.scrollY - vh * 0.5)));
    dpr = Math.min(window.devicePixelRatio || 1, cssW <= 800 ? 2 : 1.5);
    var w = Math.round(cssW * dpr), h = Math.round(cssH * dpr);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; canvas.style.width = cssW + "px"; canvas.style.height = cssH + "px"; }
    canvas.style.transform = "translate3d(0," + top + "px,0)";
    gl.viewport(0, 0, w, h);
  }
  function draw(now) {
    var pr = program(mode); gl.useProgram(pr.p);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 32, 0);
    gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 32, 8);
    gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 3, gl.FLOAT, false, 32, 20);
    gl.uniform2f(pr.u.uOrigin, 0, top); gl.uniform2f(pr.u.uView, cssW, cssH);
    gl.uniform1f(pr.u.uFront, front); gl.uniform1f(pr.u.uTime, (now - t0) / 1000); gl.uniform1f(pr.u.uW, WIDTH[mode]);
    for (var i = 0; i < runs.length; i++) { var r = runs[i]; if (r.y1 < top - 40 || r.y0 > top + cssH + 40 || r.y0 > front + 120) continue; gl.drawArrays(gl.TRIANGLE_STRIP, r.first, r.n); }
    lastDraw = now;
  }
  function frame(now) {
    raf = 0; if (mode === "svg" || lost || !gl || document.hidden) return;
    if (needsBuild) { place(); build(); }
    var vh = window.innerHeight, y = window.scrollY, dt = Math.min(0.1, (now - lastT) / 1000 || 0.016); lastT = now;
    if (y < top + vh * 0.12 && top > 0 || y + vh > top + cssH - vh * 0.12 && top + cssH < root.scrollHeight) place();
    var target = Math.max(minFront, y + vh * 0.58), moving = Math.abs(target - front) > 0.4;
    if (moving) front += (target - front) * (1 - Math.exp(-dt * 8.5)); else front = target;   // eases after the scroll
    if (moving || now - lastDraw >= IDLE[mode]) draw(now);
    raf = requestAnimationFrame(frame);
  }
  function wake() { if (!raf && mode !== "svg" && !lost && gl && !document.hidden) { lastT = performance.now(); raf = requestAnimationFrame(frame); } }

  // ── mode switching ───────────────────────────────────────────────────────
  function setMode(m, fromUser) {
    if (MODES.indexOf(m) < 0) m = "svg";
    var blocked = m !== "svg" && (reduce.matches || root.classList.contains("is-still"));
    if (m !== "svg" && !blocked) {
      mode = m;
      if (!(gl && !lost ? (function () { try { program(m); return true; } catch (e) { return false; } })() : initGL())) { blocked = true; }
    }
    if (m === "svg" || blocked) {
      mode = "svg"; root.classList.remove("faden-gl"); root.removeAttribute("data-faden"); cancelAnimationFrame(raf); raf = 0;
      if (canvas) canvas.style.display = "none";
    } else {
      root.classList.add("faden-gl"); root.setAttribute("data-faden", m); canvas.style.display = "block";
      needsBuild = true; front = Math.max(front, window.scrollY + window.innerHeight * 0.58); wake();
    }
    if (fromUser) { var url = new URL(location.href); if (mode === "svg") url.searchParams.delete("faden"); else url.searchParams.set("faden", mode); history.replaceState(null, "", url); }
    if (panel) { [].forEach.call(panel.querySelectorAll("button"), function (b) { b.setAttribute("aria-pressed", b.dataset.faden === mode ? "true" : "false"); }); note.textContent = blocked ? (reduce.matches ? "Reduzierte Bewegung: der SVG-Faden bleibt." : root.classList.contains("is-still") ? "Standbild (automatisierter Browser): der SVG-Faden bleibt." : soft ? "WebGL läuft hier nur in Software: der SVG-Faden bleibt." : "Kein WebGL hier: der SVG-Faden bleibt.") : ""; }
  }
  function ui() {
    panel = document.createElement("div"); panel.className = "faden-tool"; panel.setAttribute("role", "group"); panel.setAttribute("aria-label", "Entwurfswerkzeug: Darstellung des Fadens"); panel.lang = "de";
    panel.innerHTML = '<span class="faden-tool__label">Entwurf · Faden</span>' + MODES.map(function (m) { return '<button type="button" data-faden="' + m + '" aria-pressed="false">' + LABEL[m] + "</button>"; }).join("") + '<span class="faden-tool__note" aria-live="polite"></span>';
    note = panel.querySelector(".faden-tool__note");
    panel.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) setMode(b.dataset.faden, true); });
    document.body.appendChild(panel);
  }
  var rebuild = 0;
  function relayout() { clearTimeout(rebuild); rebuild = setTimeout(function () { needsBuild = true; wake(); }, 140); }
  window.addEventListener("scroll", wake, { passive: true });
  window.addEventListener("resize", relayout);
  document.addEventListener("visibilitychange", wake);
  document.addEventListener("toggle", relayout, true);
  window.addEventListener("load", relayout);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(relayout);
  if ("ResizeObserver" in window) new ResizeObserver(relayout).observe(document.querySelector("main") || document.body);
  if (reduce.addEventListener) reduce.addEventListener("change", function () { setMode(mode === "svg" ? new URL(location.href).searchParams.get("faden") || "svg" : mode); });
  window.addEventListener("beforeprint", function () { if (canvas) canvas.style.display = "none"; });
  window.addEventListener("afterprint", function () { if (canvas && mode !== "svg") canvas.style.display = "block"; });

  ui();
  setMode(new URL(location.href).searchParams.get("faden") || "svg");
  window.__faden = { info: function () { var o = { mode: mode, runs: runs.length, verts: vertCount, canvas: canvas ? [canvas.width, canvas.height] : null, top: top, front: Math.round(front), dpr: dpr }; if (gl) { var e = gl.getExtension("WEBGL_debug_renderer_info"); o.renderer = e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER); } return o; }, lose: function () { var e = gl && gl.getExtension("WEBGL_lose_context"); if (e) { e.loseContext(); setTimeout(function () { e.restoreContext(); }, 600); } } };
})();
