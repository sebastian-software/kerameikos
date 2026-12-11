// Enhancements for the Palamedes page draft. The page reads completely without this file.
// Nothing here runs per scroll frame: reveals are one-shot class changes from an IntersectionObserver.
// Automated browsers get the still state unless the address carries ?motion.
(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var still = reduce || (navigator.webdriver && !/[?&]motion\b/.test(location.search)) || /[?&]still\b/.test(location.search);
  // The thread itself draws with the scroll in CSS alone. In the still state it is drawn completely.
  if (still) root.classList.add("is-still");
  // The two small menus in the header are native <details>; Escape and a click outside close them.
  (function () {
    var drops = [].slice.call(document.querySelectorAll(".top__drop"));
    document.addEventListener("click", function (e) { drops.forEach(function (d) { if (d.open && !d.contains(e.target)) d.open = false; }); });
    document.addEventListener("keydown", function (e) { if (e.key !== "Escape") return; drops.forEach(function (d) { if (d.open) { d.open = false; d.querySelector("summary").focus(); } }); });
    drops.forEach(function (d) { d.addEventListener("toggle", function () { if (d.open) drops.forEach(function (o) { if (o !== d) o.open = false; }); }); });
  })();
  // Bubbles sit at their trigger like tooltips: they open on hover (after a moment), on keyboard focus and
  // on tap; a click pins one until Escape or a click elsewhere. The way from the trigger into the bubble
  // does not count as leaving, because bubbles hold links. Without this script they stay click popovers.
  (function () {
    var triggers = [].slice.call(document.querySelectorAll("button[popovertarget]:not(.bubble__close)"));
    if (!triggers.length || !HTMLElement.prototype.showPopover) return;
    var canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    var open = null, pinned = false, tIn = 0, tOut = 0, lastY = 0, quiet = false;
    root.classList.add("tips");
    triggers.forEach(function (t) {
      var b = document.getElementById(t.getAttribute("popovertarget")); if (!b) return;
      b.setAttribute("popover", "manual"); t.removeAttribute("popovertarget"); t.setAttribute("aria-controls", b.id); t.setAttribute("aria-expanded", "false");
      var c = b.querySelector(".bubble__close"); if (c) { c.removeAttribute("autofocus"); c.removeAttribute("popovertarget"); c.addEventListener("click", function () { hide(true); }); }
      t._b = b;
      t.addEventListener("click", function (e) { e.preventDefault(); if (open === t && pinned) { hide(true); return; } show(t, true); });
      t.addEventListener("focus", function () { if (quiet) { quiet = false; return; } if (t.matches(":focus-visible")) show(t, false); });
      t.addEventListener("blur", function () { later(); });
      t.addEventListener("keydown", function (e) { if (e.key === "Tab" && !e.shiftKey && open === t) { var f = b.querySelector("a[href], button:not([hidden])"); if (f && f.offsetParent !== null) { e.preventDefault(); f.focus(); } } });
      if (canHover) { t.addEventListener("pointerenter", function () { clearTimeout(tOut); clearTimeout(tIn); tIn = setTimeout(function () { if (open !== t) show(t, false); }, 120); }); t.addEventListener("pointerleave", function () { clearTimeout(tIn); later(); }); }
      b.addEventListener("pointerenter", function () { clearTimeout(tOut); });
      b.addEventListener("pointerleave", function () { later(); });
      b.addEventListener("focusin", function () { clearTimeout(tOut); });
      b.addEventListener("focusout", function () { later(); });
      b.addEventListener("keydown", function (e) { if (e.key !== "Tab") return; var fs = [].filter.call(b.querySelectorAll("a[href], button"), function (x) { return x.offsetParent !== null; }); if ((!e.shiftKey && document.activeElement === fs[fs.length - 1]) || (e.shiftKey && document.activeElement === fs[0])) { e.preventDefault(); t.focus(); } });
      b.addEventListener("click", function (e) { if (e.target.closest("a")) hide(false); });
    });
    function later() { clearTimeout(tOut); tOut = setTimeout(function () { if (!open || pinned) return; var b = open._b; if (b.matches(":hover") || open.matches(":hover") || b.contains(document.activeElement) || (document.activeElement === open && open.matches(":focus-visible"))) return; hide(false); }, 200); }
    function hide(refocus) { if (!open) return; var t = open, b = t._b; open = null; pinned = false; b.classList.remove("is-pinned"); t.setAttribute("aria-expanded", "false"); try { b.hidePopover(); } catch (e) {} if (refocus && document.activeElement !== t) { quiet = true; t.focus(); } }
    function show(t, pin) {
      if (open && open !== t) hide(false);
      var b = t._b; pinned = pin; b.classList.toggle("is-pinned", pin); open = t; t.setAttribute("aria-expanded", "true");
      try { if (!b.matches(":popover-open")) b.showPopover(); } catch (e) {}
      place(t, b); lastY = window.scrollY;
    }
    function place(t, b) {
      var r = t.getBoundingClientRect(), vw = root.clientWidth, vh = window.innerHeight, m = 10, gap = 9;
      b.style.setProperty("--bh", Math.max(160, vh - 2 * m) + "px");
      var w = b.offsetWidth, h = b.offsetHeight, x, y;
      if (t.classList.contains("askq") && r.right + gap + w + m <= vw) { x = r.right + gap + 6; y = Math.min(Math.max(m, r.top - 8), vh - h - m); }           // beside its question
      else { x = Math.min(Math.max(m, r.left), vw - w - m); y = r.bottom + gap; if (y + h > vh - m) { var above = r.top - gap - h; y = above >= m ? above : Math.max(m, vh - h - m); } }
      b.style.setProperty("--bx", Math.round(x) + "px"); b.style.setProperty("--by", Math.round(y) + "px");
    }
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && open) hide(true); });
    ["pointerdown", "touchstart"].forEach(function (ev) { document.addEventListener(ev, function (e) { if (open && !open.contains(e.target) && !open._b.contains(e.target)) hide(false); }, { passive: true }); });
    window.addEventListener("scroll", function () { if (open && Math.abs(window.scrollY - lastY) > 24) hide(false); }, { passive: true });
    window.addEventListener("resize", function () { if (open) hide(false); });
  })();

  function showOnly(list, match) {
    list.forEach(function (el) {
      var on = match(el);
      el.classList.toggle("is-on", on);
      if (on) el.removeAttribute("aria-hidden"); else el.setAttribute("aria-hidden", "true");
    });
  }

  // 1 — The sentence on the opening slip walks through its six languages.
  // The list below it keeps three rows and moves along, so the slip stays as tall as it was with three.
  // All variants sit in the same grid cell, so the slip keeps the height of the tallest one.
  (function () {
    var sentence = document.getElementById("slip-sentence");
    var label = document.getElementById("slip-lang");
    var pause = document.getElementById("slip-pause");
    if (!sentence || !label || !pause || reduce) return;

    var variants = [].slice.call(sentence.children);
    var names = [].slice.call(label.children);
    var list = document.querySelector(".slip__all");
    var items = [].slice.call(list.children);
    var index = 0;
    var timer = null;

    function show(i) {
      var lang = variants[i].lang;
      variants.forEach(function (el, n) { el.classList.toggle("is-on", n === i); });
      names.forEach(function (el, n) { el.classList.toggle("is-on", n === i); });
      var at = -1;
      items.forEach(function (li, n) { var on = li.querySelector("bdi").lang === lang; li.classList.toggle("is-on", on); if (on) at = n; });
      var top = Math.max(0, Math.min(items.length - 3, at - 1));   // the current row sits in the middle where it can
      list.style.setProperty("--at", top);
      list.classList.toggle("has-above", top > 0);
      list.classList.toggle("has-below", top < items.length - 3);
    }
    function start() {
      timer = window.setInterval(function () { index = (index + 1) % variants.length; show(index); }, 2800);
      pause.textContent = "Pause";
    }
    function stop() { window.clearInterval(timer); timer = null; pause.textContent = "Play"; }

    pause.hidden = false;
    sentence.parentNode.classList.add("is-run");
    show(0);
    pause.addEventListener("click", function () { if (timer) stop(); else start(); });
    if (!still) start(); else pause.textContent = "Play";
  })();

  // 2 — Stop VI: read the component as a visitor from another language, with one or three seats.
  // Every variant is already in the card; the switch only decides which one shows.
  // The es, fr, it and el lines are draft translations, to be checked before the page goes live.
  (function () {
    var box = document.getElementById("switch");
    var card = document.getElementById("visitor");
    if (!box || !card) return;
    var code = document.getElementById("visitor-code");
    var live = document.getElementById("visitor-live");
    var headings = [].slice.call(document.querySelectorAll("#visitor-heading span"));
    var seatLines = [].slice.call(document.querySelectorAll("#visitor-seats span"));
    var buttons = [].slice.call(box.querySelectorAll("button"));
    var lang = "de";
    var seats = "3";

    function render() {
      code.textContent = lang;
      showOnly(headings, function (el) { return el.dataset.lang === lang; });
      showOnly(seatLines, function (el) { return el.dataset.lang === lang && el.dataset.seats === seats; });
      buttons.forEach(function (b) {
        var on = b.dataset.lang ? b.dataset.lang === lang : b.dataset.seats === seats;
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      if (live) {
        live.lang = lang;
        live.textContent = card.querySelector("#visitor-heading .is-on").textContent + " " + card.querySelector("#visitor-seats .is-on").textContent;
      }
    }
    box.addEventListener("click", function (event) {
      var b = event.target.closest("button");
      if (!b) return;
      if (b.dataset.lang) lang = b.dataset.lang;
      if (b.dataset.seats) seats = b.dataset.seats;
      render();
    });
    box.hidden = false;
  })();

  // 3 — Labels and tags answer once as you walk down: stop labels fill and sentence tags arrive when the
  // drawing front of the thread reaches them. The observer adds a class a single time per element.
  if (still || !("IntersectionObserver" in window)) return;

  // Things with the character of a card arrive with a small shift, once. Nothing that already stands in
  // the first window moves. Photographs come from the side they stand on, cards and tablets from below.
  (function () {
    var sel = ".photo, .carriers__photo, .weighed__band, .why__relief, .sheet, .wax, .note, .plaque, .card, .carrier, .quote, .sender__who > div, .screen--es, .screen--fr";
    var els = [].filter.call(document.querySelectorAll(sel), function (el) { return !el.closest(".crossing") && !(el.parentNode.closest && el.parentNode.closest(sel)); });
    var vh = window.innerHeight, vw = root.clientWidth, groups = new Map();
    var arrive = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (!en.isIntersecting) return; en.target.classList.add("is-in"); arrive.unobserve(en.target); });
    }, { rootMargin: "0px 0px -7% 0px", threshold: 0.12 });
    els.forEach(function (el) {
      var r = el.getBoundingClientRect(); if (r.top < vh || r.width === 0) return;
      var photo = el.matches(".photo, .carriers__photo, .weighed__band, .why__relief");
      if (photo) { el.style.setProperty("--mx", (r.left + r.width / 2 < vw / 2 ? -18 : 18) + "px"); el.style.setProperty("--my", "0px"); }
      var g = el.parentNode, n = groups.get(g) || 0; groups.set(g, n + 1);
      if (el.matches(".card, .carrier, .sender__who > div")) el.style.setProperty("--md", Math.min(300, n * 50) + "ms");
      el.classList.add("mv"); arrive.observe(el);
    });
    root.classList.add("has-motion");
  })();

  root.classList.add("has-thread");
  var reach = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return; // still below the fold
      entry.target.classList.add("is-reached");
      reach.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -42% 0px" }); // the same line the drawing front of the thread follows
  [].forEach.call(document.querySelectorAll(".station, .tagline"), function (el) { reach.observe(el); });

  // 4 — The measurements move once, when they come into view.
  var race = document.querySelector(".race");
  var live = document.getElementById("race-live");
  var again = document.getElementById("race-again");
  function run() {
    race.classList.remove("is-running");
    void race.offsetWidth; // restart the keyframes
    race.classList.add("is-running");
  }
  if (race) {
    race.classList.add("is-armed");
    if (live && again) { live.hidden = false; again.addEventListener("click", run); }
  }
  var grow = [].slice.call(document.querySelectorAll(".pie"));
  grow.forEach(function (el) { el.classList.add("is-armed"); });

  var seen = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      seen.unobserve(entry.target);
      if (entry.target === race) run(); else entry.target.classList.add("is-in");
    });
  }, { threshold: 0.45 });
  if (race) seen.observe(race);
  grow.forEach(function (el) { seen.observe(el); });
})();

// VIII: the two lower object labels sit in the flow and move down when the side labels grow.
// Their connectors are tied to wherever the labels land, so no line ends in the air.
(function () {
  var box = document.querySelector(".carriers");
  var svg = box && box.querySelector(".carriers__lines");
  if (!svg) return;
  var paths = svg.querySelectorAll("path");
  var cards = box.querySelectorAll(".carrier");
  var base = Array.prototype.map.call(paths, function (p) { return p.getAttribute("d"); });
  function tie() {
    var u = box.clientWidth / 100;
    if (!u || getComputedStyle(svg).display === "none") return;
    [1, 2].forEach(function (i) {
      var m = /^M([\d.]+),([\d.]+)\s*(.*)$/.exec(base[i] || "");
      if (!m || !cards[i]) return;
      var top = cards[i].offsetTop / u + 0.6;
      paths[i].setAttribute("d", top > +m[2] ? "M" + m[1] + "," + top.toFixed(2) + " L" + m[1] + "," + m[2] + " " + m[3] : base[i]);
    });
  }
  tie();
  if ("ResizeObserver" in window) new ResizeObserver(tie).observe(box);
})();

// Hero: the photograph hangs level with the capitals of the headline's first line. The stylesheet
// assumes a one-line eyebrow; this follows the headline wherever a wrap or a translation puts it.
(function () {
  var o = document.querySelector(".opening");
  var h = o && o.querySelector("h1");
  var text = o && o.querySelector(".opening__text");
  if (!h || !text) return;
  var wide = window.matchMedia("(min-width: 60em)");
  function hang() {
    if (!wide.matches) { o.style.removeProperty("--photo-top"); return; }
    var top = h.getBoundingClientRect().top - o.getBoundingClientRect().top;
    o.style.setProperty("--photo-top", (top + 0.139 * parseFloat(getComputedStyle(h).fontSize)).toFixed(1) + "px");
  }
  hang();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(hang);
  if ("ResizeObserver" in window) new ResizeObserver(hang).observe(text);
})();

// The sign-up form in the footer is a placeholder: there is no list yet.
// It sends nothing and stores nothing; submitting only says so, in place.
(function () {
  var form = document.getElementById("news"), closed = document.getElementById("news-closed");
  if (!form) return;
  var field = form.querySelector("input"), msg = document.getElementById("news-msg");
  function say(text, error) {
    msg.classList.toggle("is-error", error);
    if (error) field.setAttribute("aria-invalid", "true"); else field.removeAttribute("aria-invalid");
    msg.textContent = "";
    setTimeout(function () { msg.textContent = text; }, 30);   // a repeated message is announced again
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var value = field.value.trim();
    if (!value) { say("Enter an email address first.", true); field.focus(); return; }
    if (!field.checkValidity()) { say("That does not look like an email address.", true); field.focus(); return; }
    field.value = "";
    say("Thanks for your interest. The list is not open yet, so nothing was saved.", false);
  });
  field.addEventListener("input", function () { if (field.hasAttribute("aria-invalid")) { field.removeAttribute("aria-invalid"); msg.classList.remove("is-error"); msg.textContent = ""; } });
  form.hidden = false;
  if (closed) closed.hidden = true;
})();
