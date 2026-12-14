// Shared behaviour of the Hermogen drafts, ported from the Palamedes draft. Every page reads completely
// without this file. Automated browsers get the still state unless the address carries ?motion.
(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var still = reduce || (navigator.webdriver && !/[?&]motion\b/.test(location.search)) || /[?&]still\b/.test(location.search);
  window.HERMOGEN_PAGE = { reduce: reduce, still: still };
  root.classList.add("js");
  if (still) root.classList.add("is-still");

  // The two small menus in the header are native <details>; Escape and a click outside close them.
  (function () {
    var drops = [].slice.call(document.querySelectorAll(".top__drop"));
    document.addEventListener("click", function (e) { drops.forEach(function (d) { if (d.open && (!d.contains(e.target) || e.target.closest("a"))) d.open = false; }); });
    document.addEventListener("keydown", function (e) { if (e.key !== "Escape") return; drops.forEach(function (d) { if (d.open) { d.open = false; d.querySelector("summary").focus(); } }); });
    drops.forEach(function (d) { d.addEventListener("toggle", function () { if (d.open) drops.forEach(function (o) { if (o !== d) o.open = false; }); }); });
  })();

  // Bubbles sit at their trigger like tooltips: hover (after a moment), keyboard focus, tap; a click pins one.
  (function () {
    var triggers = [].slice.call(document.querySelectorAll("button[popovertarget]:not(.bubble__close)"));
    if (!triggers.length || !HTMLElement.prototype.showPopover) return;
    var canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    var open = null, pinned = false, tIn = 0, tOut = 0, lastY = 0, quiet = false;
    root.classList.add("tips");
    triggers.forEach(function (t) {
      var b = document.getElementById(t.getAttribute("popovertarget")); if (!b) return;
      b.setAttribute("popover", "manual"); t.removeAttribute("popovertarget"); t.setAttribute("aria-controls", b.id); t.setAttribute("aria-expanded", "false");
      var c = b.querySelector(".bubble__close"); if (c) { c.removeAttribute("popovertarget"); c.addEventListener("click", function () { hide(true); }); }
      t._b = b;
      t.addEventListener("click", function (e) { e.preventDefault(); if (open === t && pinned) { hide(true); return; } show(t, true); });
      t.addEventListener("focus", function () { if (quiet) { quiet = false; return; } if (t.matches(":focus-visible")) show(t, false); });
      t.addEventListener("blur", function () { later(); });
      if (canHover) { t.addEventListener("pointerenter", function () { clearTimeout(tOut); clearTimeout(tIn); tIn = setTimeout(function () { if (open !== t) show(t, false); }, 120); }); t.addEventListener("pointerleave", function () { clearTimeout(tIn); later(); }); }
      b.addEventListener("pointerenter", function () { clearTimeout(tOut); });
      b.addEventListener("pointerleave", function () { later(); });
      b.addEventListener("focusin", function () { clearTimeout(tOut); });
      b.addEventListener("focusout", function () { later(); });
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
      var w = b.offsetWidth, h = b.offsetHeight;
      var x = Math.min(Math.max(m, r.left), vw - w - m), y = r.bottom + gap;
      if (y + h > vh - m) { var above = r.top - gap - h; y = above >= m ? above : Math.max(m, vh - h - m); }
      b.style.setProperty("--bx", Math.round(x) + "px"); b.style.setProperty("--by", Math.round(y) + "px");
    }
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && open) hide(true); });
    ["pointerdown", "touchstart"].forEach(function (ev) { document.addEventListener(ev, function (e) { if (open && !open.contains(e.target) && !open._b.contains(e.target)) hide(false); }, { passive: true }); });
    window.addEventListener("scroll", function () { if (open && Math.abs(window.scrollY - lastY) > 24) hide(false); }, { passive: true });
    window.addEventListener("resize", function () { if (open) hide(false); });
  })();

  // Draft notes (yellow, dashed) can be hidden from the draft bar, to see the page as a visitor would.
  (function () {
    var bar = document.querySelector(".draftbar");
    if (!bar || !document.querySelector(".slot")) return;
    var b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-pressed", "true"); b.textContent = "Notes: on";
    b.addEventListener("click", function () { var off = root.classList.toggle("no-slots"); b.setAttribute("aria-pressed", off ? "false" : "true"); b.textContent = off ? "Notes: off" : "Notes: on"; });
    bar.appendChild(b);
    if (/[?&]clean\b/.test(location.search)) b.click();
  })();

  // The sign-up forms are placeholders: there is no list yet. They send nothing and store nothing
  // (no request, no localStorage, no cookie); submitting only says so, in place.
  [].forEach.call(document.querySelectorAll("form.news"), function (form) {
    var field = form.querySelector("input"), msg = form.querySelector(".news__msg");
    var closed = form.parentNode.querySelector(".news__closed");
    function say(text, error) {
      msg.classList.toggle("is-error", error);
      if (error) field.setAttribute("aria-invalid", "true"); else field.removeAttribute("aria-invalid");
      msg.textContent = "";
      setTimeout(function () { msg.textContent = text; }, 30);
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
  });

  // Cards, notes, labels and photographs arrive with a small shift, once. Nothing in the first window moves.
  if (still || !("IntersectionObserver" in window)) return;
  (function () {
    var sel = ".photo, .why__relief, .wax, .note, .card, .olabel, .sender__who > div, [data-arrive]";
    var els = [].filter.call(document.querySelectorAll(sel), function (el) { return !el.closest("[data-no-arrive]") && !(el.parentNode.closest && el.parentNode.closest(sel)); });
    var vh = window.innerHeight, vw = root.clientWidth, groups = new Map();
    var arrive = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (!en.isIntersecting) return; en.target.classList.add("is-in"); arrive.unobserve(en.target); });
    }, { rootMargin: "0px 0px -7% 0px", threshold: 0.12 });
    els.forEach(function (el) {
      var r = el.getBoundingClientRect(); if (r.top < vh || r.width === 0) return;
      if (el.matches(".photo, .why__relief")) { el.style.setProperty("--mx", (r.left + r.width / 2 < vw / 2 ? -18 : 18) + "px"); el.style.setProperty("--my", "0px"); }
      var g = el.parentNode, n = groups.get(g) || 0; groups.set(g, n + 1);
      if (el.matches(".card, .sender__who > div, [data-arrive]")) el.style.setProperty("--md", Math.min(350, n * 50) + "ms");
      el.classList.add("mv"); arrive.observe(el);
    });
    root.classList.add("has-motion");
  })();
})();
