// Small enhancements only: show the chapter index while the chapters are on
// screen and mark the current one. The page reads completely without this.
(() => {
  document.documentElement.classList.add("js");
  const index = document.querySelector(".index");
  const links = [...document.querySelectorAll(".index a[data-ch]")];
  if (!index || !links.length || !("IntersectionObserver" in window)) {
    index?.classList.add("is-live");
    return;
  }
  const byId = new Map(links.map((a) => [a.dataset.ch, a]));
  const seen = new Set();
  const paint = () => {
    index.classList.toggle("is-live", seen.size > 0);
    for (const [id, a] of byId) {
      if (seen.has(id)) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    }
  };
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) seen.add(e.target.id);
        else seen.delete(e.target.id);
      }
      paint();
    },
    { rootMargin: "-45% 0px -45% 0px" },
  );
  for (const id of byId.keys()) {
    const el = document.getElementById(id);
    if (el) io.observe(el);
  }
})();
