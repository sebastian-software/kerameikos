// Small enhancement: the sentence on the opening slip walks through its six languages.
// Without JavaScript, or with reduced motion, the English sentence and the list stay as they are.
(function () {
  var sentence = document.getElementById("slip-sentence");
  var label = document.getElementById("slip-lang");
  var pause = document.getElementById("slip-pause");
  var items = document.querySelectorAll(".slip__all li");
  if (!sentence || !label || !pause) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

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
    timer = window.setInterval(function () {
      index = (index + 1) % steps.length;
      show(index);
    }, 2800);
    pause.textContent = "Pause";
  }

  function stop() {
    window.clearInterval(timer);
    timer = null;
    pause.textContent = "Play";
  }

  pause.hidden = false;
  pause.addEventListener("click", function () { if (timer) stop(); else start(); });
  // Screenshots and automated checks get the static English state.
  if (!navigator.webdriver) start(); else pause.textContent = "Play";
})();
