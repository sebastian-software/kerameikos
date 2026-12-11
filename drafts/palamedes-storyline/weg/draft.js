// Enhancements for the Palamedes page draft. The page reads completely without this file.
// Automated browsers get the still state unless the address carries ?motion.
(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var still = reduce || (navigator.webdriver && !/[?&]motion\b/.test(location.search)) || /[?&]still\b/.test(location.search);

  // 1 — The sentence on the opening slip walks through its six languages.
  (function () {
    var sentence = document.getElementById("slip-sentence");
    var label = document.getElementById("slip-lang");
    var pause = document.getElementById("slip-pause");
    var items = document.querySelectorAll(".slip__all li");
    if (!sentence || !label || !pause || reduce) return;

    var names = { de: "German", es: "Spanish", fr: "French", ja: "Japanese", ar: "Arabic" };
    var steps = [{ lang: "en", name: "English", text: sentence.textContent, dir: "ltr", item: null }];
    items.forEach(function (li) {
      var bdi = li.querySelector("bdi");
      steps.push({ lang: bdi.lang, name: names[bdi.lang], text: bdi.textContent.trim(), dir: bdi.dir || "ltr", item: li });
    });
    var index = 0;
    var timer = null;

    function show(i) {
      var step = steps[i];
      sentence.classList.add("is-out");
      window.setTimeout(function () {
        sentence.textContent = step.text;
        sentence.lang = step.lang;
        sentence.dir = step.dir;
        label.textContent = step.name;
        items.forEach(function (li) { li.classList.toggle("is-on", li === step.item); });
        sentence.classList.remove("is-out");
      }, 360);
    }
    function start() {
      timer = window.setInterval(function () { index = (index + 1) % steps.length; show(index); }, 2800);
      pause.textContent = "Pause";
    }
    function stop() { window.clearInterval(timer); timer = null; pause.textContent = "Play"; }

    pause.hidden = false;
    pause.addEventListener("click", function () { if (timer) stop(); else start(); });
    if (!still) start(); else pause.textContent = "Play";
  })();

  // 2 — Stop VI: read the component as a visitor from another language, with one or three seats.
  // The es, fr, ja and ar seat lines are illustrations for this draft.
  (function () {
    var box = document.getElementById("switch");
    var card = document.getElementById("visitor");
    if (!box || !card) return;
    var code = document.getElementById("visitor-code");
    var heading = document.getElementById("visitor-heading");
    var seatsLine = document.getElementById("visitor-seats");
    var data = {
      de: ["Deine Reise beginnt morgen.", "1 Platz frei", "3 Plätze frei"],
      en: ["Your trip starts tomorrow.", "1 seat left", "3 seats left"],
      es: ["Tu viaje empieza mañana.", "1 plaza libre", "3 plazas libres"],
      fr: ["Votre voyage commence demain.", "1 place libre", "3 places libres"],
      ja: ["旅は明日から始まります。", "残り1席", "残り3席"],
      ar: ["رحلتك تبدأ غدًا.", "مقعد واحد متبقٍ", "3 مقاعد متبقية"]
    };
    var lang = "de";
    var seats = "3";

    function render() {
      card.lang = lang;
      card.dir = lang === "ar" ? "rtl" : "ltr";
      code.textContent = lang;
      heading.textContent = data[lang][0];
      seatsLine.textContent = data[lang][seats === "1" ? 1 : 2];
      box.querySelectorAll("button").forEach(function (b) {
        var on = b.dataset.lang ? b.dataset.lang === lang : b.dataset.seats === seats;
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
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

  // 3 — Scroll: the thread draws itself as you walk down; beads fill and tags arrive when it reaches them.
  // What is drawn stays drawn. Nothing is pinned and nothing waits for the animation.
  if (still) return;

  root.classList.add("has-thread");
  var segments = [].slice.call(document.querySelectorAll(".opening__drop, .bridge, .station, .fired"));
  var marks = [].slice.call(document.querySelectorAll(".station, .tagline"));
  var queued = false;

  function draw() {
    queued = false;
    var tip = window.innerHeight * 0.72;
    segments.forEach(function (el) {
      if (el._done) return;
      var box = el.getBoundingClientRect();
      var d = Math.max(0, Math.min(box.height, tip - box.top));
      if (d >= box.height - 1) { el._done = true; el.style.setProperty("--drawn", "999rem"); return; }
      if (d > (el._d || 0)) { el._d = d; el.style.setProperty("--drawn", d + "px"); }
    });
    marks = marks.filter(function (el) {
      if (el.getBoundingClientRect().top + 24 > tip) return true;
      el.classList.add("is-reached");
      return false;
    });
  }
  function queue() { if (!queued) { queued = true; window.requestAnimationFrame(draw); } }

  segments.forEach(function (el) { el.style.setProperty("--drawn", "0px"); });
  draw();
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);

  // 4 — The measurements move once, when they come into view.
  if (!("IntersectionObserver" in window)) return;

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
  var grow = [].slice.call(document.querySelectorAll(".ruler, .areas"));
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
