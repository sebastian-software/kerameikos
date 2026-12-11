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
  // A link inside a bubble closes the bubble before it jumps.
  document.addEventListener("click", function (e) { var a = e.target.closest && e.target.closest(".bubble a"); if (a) { var b = a.closest(".bubble"); if (b.hidePopover) try { b.hidePopover(); } catch (err) {} } });

  function showOnly(list, match) {
    list.forEach(function (el) {
      var on = match(el);
      el.classList.toggle("is-on", on);
      if (on) el.removeAttribute("aria-hidden"); else el.setAttribute("aria-hidden", "true");
    });
  }

  // 1 — The sentence on the opening slip walks through its four languages.
  // All variants sit in the same grid cell, so the slip keeps the height of the tallest one.
  (function () {
    var sentence = document.getElementById("slip-sentence");
    var label = document.getElementById("slip-lang");
    var pause = document.getElementById("slip-pause");
    if (!sentence || !label || !pause || reduce) return;

    var variants = [].slice.call(sentence.children);
    var names = [].slice.call(label.children);
    var items = [].slice.call(document.querySelectorAll(".slip__all li"));
    var index = 0;
    var timer = null;

    function show(i) {
      var lang = variants[i].lang;
      variants.forEach(function (el, n) { el.classList.toggle("is-on", n === i); });
      names.forEach(function (el, n) { el.classList.toggle("is-on", n === i); });
      items.forEach(function (li) { li.classList.toggle("is-on", li.querySelector("bdi").lang === lang); });
    }
    function start() {
      timer = window.setInterval(function () { index = (index + 1) % variants.length; show(index); }, 2800);
      pause.textContent = "Pause";
    }
    function stop() { window.clearInterval(timer); timer = null; pause.textContent = "Play"; }

    pause.hidden = false;
    pause.addEventListener("click", function () { if (timer) stop(); else start(); });
    if (!still) start(); else pause.textContent = "Play";
  })();

  // 2 — Stop VI: read the component as a visitor from another language, with one or three seats.
  // Every variant is already in the card; the switch only decides which one shows.
  // The es and fr seat lines are illustrations for this draft.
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
    var sel = ".photo, .carriers__photo, .weighed__band, .why__relief, .sheet, .wax, .note, .plaque, .nofit__tag, .card, .carrier, .quote, .sender__who > div, .screen--es, .screen--fr";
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
