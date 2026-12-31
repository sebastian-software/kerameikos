// src/tokens/vars.css.ts
var vars = { color: { stone: "var(--kr-color-stone)", stoneLight: "var(--kr-color-stone-light)", ink: "var(--kr-color-ink)", ink2: "var(--kr-color-ink2)", clay: "var(--kr-color-clay)", clayLine: "var(--kr-color-clay-line)", clayDeep: "var(--kr-color-clay-deep)", clayWash: "var(--kr-color-clay-wash)", clayLight: "var(--kr-color-clay-light)", green: "var(--kr-color-green)", greenText: "var(--kr-color-green-text)", greenDeep: "var(--kr-color-green-deep)", greenDarker: "var(--kr-color-green-darker)", greenLight: "var(--kr-color-green-light)", sage: "var(--kr-color-sage)", sageLight: "var(--kr-color-sage-light)", wax: "var(--kr-color-wax)", waxInk: "var(--kr-color-wax-ink)", waxDim: "var(--kr-color-wax-dim)", wood: "var(--kr-color-wood)", blue: "var(--kr-color-blue)", note: "var(--kr-color-note)", plate: "var(--kr-color-plate)" }, surface: { ground: "var(--kr-surface-ground)", groundColor: "var(--kr-surface-ground-color)", ink: "var(--kr-surface-ink)", inkSoft: "var(--kr-surface-ink-soft)", link: "var(--kr-surface-link)", linkHover: "var(--kr-surface-link-hover)", label: "var(--kr-surface-label)", accent: "var(--kr-surface-accent)", onAccent: "var(--kr-surface-on-accent)", accentHover: "var(--kr-surface-accent-hover)", line: "var(--kr-surface-line)", rule: "var(--kr-surface-rule)", focus: "var(--kr-surface-focus)", sign: "var(--kr-surface-sign)", signLine: "var(--kr-surface-sign-line)", signHover: "var(--kr-surface-sign-hover)" }, font: { inscription: "var(--kr-font-inscription)", voice: "var(--kr-font-voice)", information: "var(--kr-font-information)", code: "var(--kr-font-code)" }, weight: { regular: "var(--kr-weight-regular)", medium: "var(--kr-weight-medium)", semibold: "var(--kr-weight-semibold)" }, caps: { inscription: "var(--kr-caps-inscription)", stopName: "var(--kr-caps-stop-name)", wordmark: "var(--kr-caps-wordmark)", label: "var(--kr-caps-label)" }, lineHeight: { body: "var(--kr-line-height-body)", tight: "var(--kr-line-height-tight)", snug: "var(--kr-line-height-snug)", voice: "var(--kr-line-height-voice)" }, step: { "0": "var(--kr-step-0)", "1": "var(--kr-step-1)", "2": "var(--kr-step-2)", "3": "var(--kr-step-3)", "4": "var(--kr-step-4)", "5": "var(--kr-step-5)", "6": "var(--kr-step-6)", "7": "var(--kr-step-7)", "8": "var(--kr-step-8)", "9": "var(--kr-step-9)", "-2": "var(--kr-step--2)", "-1": "var(--kr-step--1)" }, space: { xs: "var(--kr-space-xs)", s: "var(--kr-space-s)", m: "var(--kr-space-m)", l: "var(--kr-space-l)", xl: "var(--kr-space-xl)", xxl: "var(--kr-space-xxl)" }, layout: { page: "var(--kr-layout-page)", inset: "var(--kr-layout-inset)", edge: "var(--kr-layout-edge)", islandRoom: "var(--kr-layout-island-room)", islandRoomBold: "var(--kr-layout-island-room-bold)" }, radius: { hair: "var(--kr-radius-hair)", chip: "var(--kr-radius-chip)", plate: "var(--kr-radius-plate)", tag: "var(--kr-radius-tag)", round: "var(--kr-radius-round)" }, shadow: { paper: "var(--kr-shadow-paper)", card: "var(--kr-shadow-card)", menu: "var(--kr-shadow-menu)", bubble: "var(--kr-shadow-bubble)", tag: "var(--kr-shadow-tag)", plate: "var(--kr-shadow-plate)", seal: "var(--kr-shadow-seal)" }, texture: { paper: "var(--kr-texture-paper)", note: "var(--kr-texture-note)", clay: "var(--kr-texture-clay)", clayDeep: "var(--kr-texture-clay-deep)", wax: "var(--kr-texture-wax)" }, motion: { quick: "var(--kr-motion-quick)", nudge: "var(--kr-motion-nudge)", open: "var(--kr-motion-open)", reach: "var(--kr-motion-reach)", arrive: "var(--kr-motion-arrive)", ease: "var(--kr-motion-ease)", easeArrive: "var(--kr-motion-ease-arrive)", hoverDelay: "var(--kr-motion-hover-delay)", leaveDelay: "var(--kr-motion-leave-delay)", stagger: "var(--kr-motion-stagger)" } };

// src/tokens/values.ts
var stoneTile = 'url("../assets/surfaces/stone.jpg") 0 0 / 34rem';
var overlay = (color) => `linear-gradient(${color}, ${color})`;
var palette = {
  stone: "#f3eee3",
  stoneLight: "#faf6ee",
  ink: "#16242f",
  ink2: "#44515a",
  clay: "#a94b29",
  clayLine: "#b5522e",
  clayDeep: "#8a3d22",
  clayWash: "#f0d9c8",
  clayLight: "#f3b793",
  green: "#5f6d3a",
  greenText: "#4c5a2c",
  greenDeep: "#2c3a25",
  greenDarker: "#212c1c",
  greenLight: "#c8d4a2",
  sage: "#dde2cc",
  sageLight: "#eceee0",
  wax: "#2f2620",
  waxInk: "#f0e4d0",
  waxDim: "#b9a68c",
  wood: "#8a6a47",
  blue: "#3d5a7a",
  note: "#f7ead0",
  plate: "#ffffff"
};
var stoneSurface = {
  ground: `${overlay("rgba(249, 245, 236, 0.42)")}, ${stoneTile}, ${palette.stone}`,
  groundColor: palette.stone,
  ink: palette.ink,
  inkSoft: palette.ink2,
  link: palette.ink,
  linkHover: palette.clayDeep,
  label: palette.clayDeep,
  accent: palette.clay,
  onAccent: "#fff8ef",
  accentHover: palette.clayDeep,
  line: palette.clayLine,
  rule: "rgba(22, 36, 47, 0.14)",
  focus: palette.blue,
  sign: palette.clayDeep,
  signLine: "rgba(138, 61, 34, 0.38)",
  signHover: palette.ink
};
var media = {
  /** Phones and small tablets: one column. */
  narrow: "screen and (max-width: 59.9375em)",
  /** The desktop layout, from 960 px. */
  wide: "screen and (min-width: 60em)",
  /** The tight desktop range, 960 to 1180 px. */
  tight: "screen and (min-width: 60em) and (max-width: 73.75em)",
  /** Below 1024 px the header moves its links into a menu. */
  compactHeader: "screen and (max-width: 63.9375em)",
  /** 960 to 1280 px: the header shrinks its emblem and gaps. */
  mediumHeader: "screen and (min-width: 60em) and (max-width: 79.9375em)",
  /** Very narrow phones. */
  tiny: "screen and (max-width: 30em)",
  reducedMotion: "(prefers-reduced-motion: reduce)",
  motionOk: "(prefers-reduced-motion: no-preference)",
  canHover: "(hover: hover) and (pointer: fine)"
};

// src/tokens/surface.css.ts
var surface = { stone: "kr-stone-17srmas1 kr-17srmas0", clay: "kr-clay-17srmas2 kr-17srmas0", forest: "kr-forest-17srmas3 kr-17srmas0", forestDark: "kr-forestDark-17srmas4 kr-17srmas0", wax: "kr-wax-17srmas5 kr-17srmas0" };
var surfaceValues = { stone: { ground: 'linear-gradient(rgba(249, 245, 236, 0.42), rgba(249, 245, 236, 0.42)), url("../assets/surfaces/stone.jpg") 0 0 / 34rem, #f3eee3', groundColor: "#f3eee3", ink: "#16242f", inkSoft: "#44515a", link: "#16242f", linkHover: "#8a3d22", label: "#8a3d22", accent: "#a94b29", onAccent: "#fff8ef", accentHover: "#8a3d22", line: "#b5522e", rule: "rgba(22, 36, 47, 0.14)", focus: "#3d5a7a", sign: "#8a3d22", signLine: "rgba(138, 61, 34, 0.38)", signHover: "#16242f" }, clay: { ground: 'linear-gradient(rgba(122, 44, 20, 0.6), rgba(122, 44, 20, 0.6)), url("../assets/surfaces/clay.jpg") 0 0 / 30rem, #86361d', groundColor: "#86361d", ink: "#f8f2e4", inkSoft: "#fbece0", link: "#f8f2e4", linkHover: "#fff8ef", label: "#fbece0", accent: "#fff3e6", onAccent: "#8a3d22", accentHover: "#ffffff", line: "#f3b793", rule: "rgba(255, 236, 220, 0.36)", focus: "#f7f0e1", sign: "#fff8ef", signLine: "rgba(255, 248, 239, 0.55)", signHover: "#ffffff" }, forest: { ground: 'linear-gradient(rgba(44, 58, 37, 0.74), rgba(44, 58, 37, 0.74)), url("../assets/surfaces/forest.jpg") 0 0 / 20rem, #2c3a25', groundColor: "#2c3a25", ink: "#f4efe1", inkSoft: "#ece7d6", link: "#f4efe1", linkHover: "#f3b793", label: "#c8d4a2", accent: "#f3b793", onAccent: "#2b170c", accentHover: "#fff3e6", line: "#f3b793", rule: "rgba(200, 212, 162, 0.42)", focus: "#f3b793", sign: "#f9cbb0", signLine: "rgba(249, 203, 176, 0.5)", signHover: "#fff8ef" }, forestDark: { ground: "#212c1c", groundColor: "#212c1c", ink: "#d9d6c6", inkSoft: "#c9c6b6", link: "#f1ecdd", linkHover: "#f3b793", label: "#c8d4a2", accent: "#f3b793", onAccent: "#2b170c", accentHover: "#fff3e6", line: "#f3b793", rule: "rgba(241, 236, 221, 0.35)", focus: "#f3b793", sign: "#f1ecdd", signLine: "rgba(241, 236, 221, 0.35)", signHover: "#f3b793" }, wax: { ground: "#2f2620", groundColor: "#2f2620", ink: "#d8cdbb", inkSoft: "#b9a68c", link: "#efe5d3", linkHover: "#f3b793", label: "#b9a68c", accent: "#f3b793", onAccent: "#2b170c", accentHover: "#fff3e6", line: "#f3b793", rule: "rgba(239, 229, 211, 0.3)", focus: "#f3b793", sign: "#efe5d3", signLine: "rgba(239, 229, 211, 0.3)", signHover: "#f3b793" } };

// src/tokens/fonts.css.ts
var FONT_HOST = "https://assets.sebastian-software.com";

// src/util.ts
var cx = (...parts) => parts.filter(Boolean).join(" ");

// node_modules/ardo/dist/react/jsx-runtime.js
import { Fragment, jsx, jsxs } from "react/jsx-runtime";

// src/components/Surface/Surface.tsx
function Surface({ tone, as, className, ...rest }) {
  const Element = as ?? "div";
  return /* @__PURE__ */ jsx(Element, { ...rest, className: cx(surface[tone], className) });
}

// src/components/Lockup/Lockup.css.ts
var emblemImage = "kr-14fl5up6";
var root = "kr-14fl5up3";
var seal = "kr-14fl5up7";
var size = { header: "kr-header-14fl5up4", footer: "kr-footer-14fl5up5" };
var wordmarkImage = "kr-14fl5up8";
var wordmarkText = "kr-14fl5up9";

// src/components/Lockup/Lockup.tsx
function Lockup({ name: name3, emblem, wordmark, size: size2 = "header", href, linkAs, label: label2, className, ...rest }) {
  const Element = href === void 0 ? "span" : linkAs ?? "a";
  const linked = href !== void 0;
  return /* @__PURE__ */ jsxs(
    Element,
    {
      ...rest,
      ...linked ? { href, "aria-label": label2 ?? name3 } : {},
      className: cx(root, size[size2], className),
      children: [
        /* @__PURE__ */ jsx("img", { className: cx(emblemImage, size2 === "header" && seal), src: emblem, alt: "", width: 240, height: 240, decoding: "async" }),
        wordmark ? /* @__PURE__ */ jsx("img", { className: wordmarkImage, src: wordmark, alt: linked ? "" : name3, decoding: "async" }) : /* @__PURE__ */ jsx("span", { className: wordmarkText, "aria-hidden": linked || void 0, children: name3 })
      ]
    }
  );
}

// src/components/Header/Header.tsx
import { useId, useRef as useRef2 } from "react";

// src/a11y.css.ts
var visuallyHidden = "kr-19wc5ep0";

// src/components/Header/Header.css.ts
var bold = "kr-ny0k0ui";
var current = "kr-ny0k0ud";
var drop = "kr-ny0k0u5";
var icon = "kr-ny0k0u4";
var inner = "kr-ny0k0u1";
var island = "kr-ny0k0uh";
var item = "kr-ny0k0uc";
var language = "kr-ny0k0u6";
var list = "kr-ny0k0ub";
var menu = "kr-ny0k0u7";
var menuSummary = "kr-ny0k0u9";
var menuWord = "kr-ny0k0ua";
var nav = "kr-ny0k0u2";
var navLink = "kr-ny0k0u3";
var openProperty = "--kr-ny0k0uf";
var root2 = "kr-ny0k0u0";
var sheet = "kr-ny0k0uj";
var summary = "kr-ny0k0u8";
var unavailable = "kr-ny0k0ue";
var veil = "kr-ny0k0ug";

// src/components/Header/HeaderVeil.tsx
import { useRef } from "react";

// src/components/Header/useGround.ts
import { useEffect } from "react";
var IOS = "(-webkit-touch-callout: none)";
var LEAD = 120;
var MEMORY = 60;
var isOpaque = (color) => color !== "transparent" && !color.startsWith("rgba(") && !color.includes("/");
function readGrounds() {
  const width = document.documentElement.clientWidth;
  const grounds = [];
  const visit = (element) => {
    const box = element.getBoundingClientRect();
    if (box.width > 0 && box.width <= width - 1) return;
    const { backgroundColor, display, position } = getComputedStyle(element);
    if (display === "none" || position === "fixed") return;
    if (box.height > 0 && isOpaque(backgroundColor)) {
      grounds.push({ top: box.top + window.scrollY, bottom: box.bottom + window.scrollY, color: backgroundColor });
    }
    for (const child of element.children) visit(child);
  };
  visit(document.documentElement);
  return grounds;
}
function groundAt(grounds, y) {
  for (let i = grounds.length - 1; i >= 0; i--) {
    const { top, bottom, color } = grounds[i];
    if (top <= y && y < bottom) return color;
  }
  return void 0;
}
function aheadOf(marks) {
  const first = marks[0];
  const last = marks[marks.length - 1];
  return last.time > first.time ? last.y + (last.y - first.y) / (last.time - first.time) * LEAD : last.y;
}
function followGround(veil2) {
  let frame2 = 0;
  let grounds;
  let middle = 0;
  let marks = [];
  const update = (time) => {
    frame2 = 0;
    if (!grounds) {
      grounds = readGrounds();
      middle = veil2.offsetHeight / 2;
    }
    const y = window.scrollY;
    const last = marks[marks.length - 1];
    if (last && Math.abs(y - last.y) > window.innerHeight) marks = [];
    marks.push({ time, y });
    marks = marks.filter((mark) => mark.time >= time - MEMORY);
    const end = document.documentElement.scrollHeight - window.innerHeight;
    const ground = groundAt(grounds, Math.max(0, Math.min(aheadOf(marks), end)) + middle) ?? "";
    if (veil2.style.backgroundColor !== ground) veil2.style.backgroundColor = ground;
    if (marks.some((mark) => mark.y !== y)) schedule();
  };
  const schedule = () => {
    if (!frame2) frame2 = window.requestAnimationFrame(update);
  };
  const scrolled = () => {
    if (!frame2) grounds = void 0;
    schedule();
  };
  const resized = new ResizeObserver(() => {
    grounds = void 0;
    schedule();
  });
  window.addEventListener("scroll", scrolled, { passive: true });
  resized.observe(document.body);
  schedule();
  return () => {
    window.removeEventListener("scroll", scrolled);
    resized.disconnect();
    if (frame2) window.cancelAnimationFrame(frame2);
    veil2.style.removeProperty("background-color");
  };
}
function useGround(ref) {
  useEffect(() => ref.current && CSS.supports(IOS) ? followGround(ref.current) : void 0, [ref]);
}

// src/components/Header/HeaderVeil.tsx
function HeaderVeil() {
  const ref = useRef(null);
  useGround(ref);
  return /* @__PURE__ */ jsx("div", { ref, className: veil, "aria-hidden": "true" });
}

// src/components/Header/icons.tsx
function GitHubMark() {
  return /* @__PURE__ */ jsx("svg", { className: icon, viewBox: "0 0 16 16", width: "16", height: "16", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ jsx(
    "path",
    {
      fill: "currentColor",
      d: "M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"
    }
  ) });
}
function Globe() {
  return /* @__PURE__ */ jsx("svg", { className: icon, viewBox: "0 0 16 16", width: "16", height: "16", "aria-hidden": "true", focusable: "false", children: /* @__PURE__ */ jsxs("g", { fill: "none", stroke: "currentColor", strokeWidth: "1.2", children: [
    /* @__PURE__ */ jsx("circle", { cx: "8", cy: "8", r: "6.6" }),
    /* @__PURE__ */ jsx("path", { d: "M1.4 8h13.2M8 1.4c2.2 2 2.2 11.2 0 13.2M8 1.4c-2.2 2-2.2 11.2 0 13.2" })
  ] }) });
}

// src/components/Header/useDropdowns.ts
import { useEffect as useEffect2 } from "react";
function useDropdowns(container) {
  useEffect2(() => {
    const root7 = container.current;
    if (!root7) return;
    const drops = () => [...root7.querySelectorAll("details")];
    const onClick = (event) => {
      for (const drop2 of drops()) if (drop2.open && !drop2.contains(event.target)) drop2.open = false;
    };
    const onKey2 = (event) => {
      if (event.key !== "Escape") return;
      for (const drop2 of drops()) {
        if (!drop2.open) continue;
        drop2.open = false;
        drop2.querySelector("summary")?.focus();
      }
    };
    const onToggle = (event) => {
      const opened = event.target;
      if (opened.open) {
        for (const drop2 of drops()) if (drop2 !== opened) drop2.open = false;
      }
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey2);
    root7.addEventListener("toggle", onToggle, true);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey2);
      root7.removeEventListener("toggle", onToggle, true);
    };
  }, [container]);
}

// src/components/Header/useIsland.ts
import { useEffect as useEffect3 } from "react";
var ISLAND_SHRINK = 80;
function islandOpen(scrollY, still = false) {
  const share = Math.min(Math.max(1 - scrollY / ISLAND_SHRINK, 0), 1);
  return Math.round((still ? Math.round(share) : share) * 1e3) / 1e3;
}
function useIsland(ref, bold2, property) {
  useEffect3(() => {
    const element = ref.current;
    if (!bold2 || !element) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame2 = 0;
    const update = () => {
      frame2 = 0;
      const still = reduced.matches || element.closest('[data-kr-motion="still"]') !== null;
      element.style.setProperty(property, String(islandOpen(window.scrollY, still)));
    };
    const schedule = () => {
      if (!frame2) frame2 = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    reduced.addEventListener("change", update);
    return () => {
      window.removeEventListener("scroll", schedule);
      reduced.removeEventListener("change", update);
      if (frame2) window.cancelAnimationFrame(frame2);
      element.style.removeProperty(property);
    };
  }, [ref, bold2, property]);
}

// src/components/Header/Header.tsx
function Header({ lockup: lockup2, links, github, languages = [], navLabel, labels = {}, linkAs, island: island2, children, className }) {
  const ref = useRef2(null);
  useDropdowns(ref);
  useIsland(ref, island2 === "bold", openProperty);
  const group = useId();
  const Link = linkAs ?? "a";
  const { language: languageWord = "Language", unavailable: unavailable2 = "not available yet", menu: menu2 = "Menu" } = labels;
  const current2 = languages.find((language2) => language2.current) ?? languages[0];
  const githubLabel = github?.label ?? "GitHub";
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    island2 && /* @__PURE__ */ jsx(HeaderVeil, {}),
    /* @__PURE__ */ jsx("header", { ref, className: cx(root2, island2 && island, island2 === "bold" && bold, className), children: /* @__PURE__ */ jsxs(Sheet, { floating: island2 !== void 0, children: [
      /* @__PURE__ */ jsxs("div", { className: inner, children: [
        lockup2,
        /* @__PURE__ */ jsxs("nav", { className: nav, "aria-label": navLabel, children: [
          links.map((link2) => /* @__PURE__ */ jsx(Link, { className: navLink, href: link2.href, children: link2.label }, link2.href)),
          github && /* @__PURE__ */ jsxs("a", { className: navLink, href: github.href, rel: "noopener", children: [
            /* @__PURE__ */ jsx(GitHubMark, {}),
            /* @__PURE__ */ jsx("span", { children: githubLabel })
          ] })
        ] }),
        languages.length > 1 && current2 && /* @__PURE__ */ jsxs("details", { className: cx(drop, language), name: group, children: [
          /* @__PURE__ */ jsxs("summary", { className: summary, children: [
            /* @__PURE__ */ jsx(Globe, {}),
            /* @__PURE__ */ jsx("span", { children: current2.code.toUpperCase() }),
            /* @__PURE__ */ jsx("span", { className: visuallyHidden, children: `, ${languageWord}: ${current2.label}` })
          ] }),
          /* @__PURE__ */ jsx("ul", { className: list, children: languages.map((language2) => /* @__PURE__ */ jsx("li", { children: language2 === current2 ? /* @__PURE__ */ jsx("span", { className: cx(item, current), "aria-current": "true", lang: language2.code, children: language2.label }) : language2.href ? /* @__PURE__ */ jsx("a", { className: item, href: language2.href, hrefLang: language2.code, lang: language2.code, children: language2.label }) : /* @__PURE__ */ jsxs("span", { className: cx(item, unavailable), "aria-disabled": "true", children: [
            /* @__PURE__ */ jsx("span", { lang: language2.code, children: language2.label }),
            " ",
            /* @__PURE__ */ jsx("small", { children: unavailable2 })
          ] }) }, language2.code)) })
        ] }),
        /* @__PURE__ */ jsxs("details", { className: cx(drop, menu), name: group, children: [
          /* @__PURE__ */ jsx("summary", { className: cx(summary, menuSummary), children: /* @__PURE__ */ jsx("span", { className: menuWord, children: menu2 }) }),
          /* @__PURE__ */ jsxs("ul", { className: list, children: [
            links.map((link2) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { className: item, href: link2.href, children: link2.label }) }, link2.href)),
            github && /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("a", { className: item, href: github.href, rel: "noopener", children: [
              /* @__PURE__ */ jsx(GitHubMark, {}),
              githubLabel
            ] }) })
          ] })
        ] })
      ] }),
      children
    ] }) })
  ] });
}
function Sheet({ floating, children }) {
  return floating ? /* @__PURE__ */ jsx("div", { className: sheet, children }) : /* @__PURE__ */ jsx(Fragment, { children });
}

// src/components/Sign/Sign.css.ts
var direction = { on: "kr-on-9g0faf1", out: "kr-out-9g0faf2", back: "kr-back-9g0faf3" };
var root3 = "kr-9g0faf0";
var row = "kr-9g0faf4";

// src/components/Sign/Sign.tsx
function Sign({ href, children, direction: direction2 = "on", linkAs, className, ...rest }) {
  const Link = linkAs ?? "a";
  return /* @__PURE__ */ jsx(Link, { ...rest, href, className: cx(root3, direction[direction2], className), children });
}
function Signs({ children, className }) {
  return /* @__PURE__ */ jsx("p", { className: cx(row, className), children });
}

// src/components/Sender/Sender.tsx
import { useId as useId2 } from "react";

// src/components/Sender/Sender.css.ts
var inner2 = "kr-d89hyt1";
var logo = "kr-d89hyt5";
var plate = "kr-d89hyt4";
var root4 = "kr-d89hyt0";
var statement = "kr-d89hyt2";
var who = "kr-d89hyt3";

// src/components/Sender/Sender.tsx
import softwareLogo from "kerameikos/brands/sebastian-software.svg";
import consultingLogo from "kerameikos/brands/sebastian-consulting.svg";
var companies = [
  { key: "software", name: "Sebastian Software GmbH", logo: softwareLogo, height: 41, href: "https://sebastian-software.com" },
  { key: "consulting", name: "Sebastian Consulting", logo: consultingLogo, height: 40, href: "https://sebastian-consulting.com/" }
];
function Sender({ statement: statement2, software = {}, consulting = {}, className }) {
  const id = useId2();
  const given = { software, consulting };
  return /* @__PURE__ */ jsx("section", { className: cx(root4, className), "aria-labelledby": id, children: /* @__PURE__ */ jsxs("div", { className: inner2, children: [
    /* @__PURE__ */ jsx("p", { className: statement, id, children: statement2 }),
    /* @__PURE__ */ jsx("div", { className: who, children: companies.map((company) => {
      const { href = company.href, note: note2, link: link2 } = given[company.key];
      return /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("a", { className: plate, href, rel: "noopener", children: /* @__PURE__ */ jsx(
          "img",
          {
            className: logo,
            src: company.logo,
            width: 212,
            height: company.height,
            alt: company.name,
            loading: "lazy"
          }
        ) }),
        note2 && /* @__PURE__ */ jsx("p", { children: note2 }),
        link2 && /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx(Sign, { href: link2.href, direction: "out", rel: "noopener", children: link2.label }) })
      ] }, company.key);
    }) })
  ] }) });
}

// src/components/Footer/Footer.css.ts
var base = "kr-1ko6vbic";
var baseInner = "kr-1ko6vbid";
var brand = "kr-1ko6vbi2";
var built = "kr-1ko6vbif";
var column = "kr-1ko6vbi6";
var family = "kr-1ko6vbi4";
var head = "kr-1ko6vbi5";
var item2 = "kr-1ko6vbi8";
var legal = "kr-1ko6vbie";
var link = "kr-1ko6vbi9";
var list2 = "kr-1ko6vbi7";
var lockup = "kr-1ko6vbi3";
var main = "kr-1ko6vbi1";
var note = "kr-1ko6vbia";
var root5 = "kr-1ko6vbi0";
var slot = "kr-1ko6vbib";

// src/components/Footer/Footer.tsx
function Footer({ lockup: lockup2, line, family: family2, signUp, columns, copyright, legal: legal2 = [], built: built2, linkAs, className }) {
  const Link = linkAs ?? "a";
  const grid = {
    gridTemplateColumns: ["minmax(0, 46fr)", ...columns.map((_, index) => `minmax(0, ${index === columns.length - 1 ? 24 : 20}fr)`)].join(" ")
  };
  return /* @__PURE__ */ jsxs("footer", { className: cx(root5, className), children: [
    /* @__PURE__ */ jsx("div", { className: surface.forestDark, children: /* @__PURE__ */ jsxs("div", { className: main, style: grid, children: [
      /* @__PURE__ */ jsxs("div", { className: brand, children: [
        /* @__PURE__ */ jsx("div", { className: lockup, children: lockup2 }),
        /* @__PURE__ */ jsx("p", { children: line }),
        family2 && /* @__PURE__ */ jsx("p", { className: family, children: family2 }),
        signUp && /* @__PURE__ */ jsx("div", { className: slot, children: signUp })
      ] }),
      columns.map((column2) => /* @__PURE__ */ jsxs("nav", { className: column, "aria-label": column2.title, children: [
        /* @__PURE__ */ jsx("p", { className: head, children: column2.title }),
        /* @__PURE__ */ jsx("ul", { className: list2, children: column2.links.map((link2) => /* @__PURE__ */ jsx("li", { className: item2, children: /* @__PURE__ */ jsxs(Link, { className: link, href: link2.href, rel: link2.external ? "noopener" : void 0, children: [
          link2.icon,
          link2.icon ? /* @__PURE__ */ jsx("span", { children: link2.label }) : link2.label,
          link2.note && /* @__PURE__ */ jsx("small", { className: note, children: link2.note })
        ] }) }, link2.href)) })
      ] }, column2.title))
    ] }) }),
    /* @__PURE__ */ jsx("div", { className: cx(surface.wax, base), children: /* @__PURE__ */ jsxs("div", { className: baseInner, children: [
      /* @__PURE__ */ jsx("p", { children: copyright }),
      legal2.length > 0 && /* @__PURE__ */ jsx("p", { className: legal, children: legal2.map((link2) => /* @__PURE__ */ jsx(Link, { href: link2.href, children: link2.label }, link2.href)) }),
      built2 && /* @__PURE__ */ jsx("p", { className: built, children: built2 })
    ] }) })
  ] });
}

// src/components/Footer/SignUpForm.tsx
import { useEffect as useEffect4, useId as useId3, useRef as useRef3, useState } from "react";

// src/components/Footer/SignUpForm.css.ts
var button = "kr-g2z7l85";
var closed = "kr-g2z7l81";
var error = "kr-g2z7l87";
var field = "kr-g2z7l84";
var head2 = "kr-g2z7l80";
var label = "kr-g2z7l82";
var message = "kr-g2z7l86";
var row2 = "kr-g2z7l83";

// src/components/Footer/SignUpForm.tsx
function SignUpForm({ heading, closedNote, onSignUp, labels = {}, messages = {}, className }) {
  const id = useId3();
  const field2 = useRef3(null);
  const [ready, setReady] = useState(false);
  const [message2, setMessage] = useState({ text: "", error: false });
  useEffect4(() => setReady(true), []);
  const {
    empty = "Enter an email address first.",
    invalid = "That does not look like an email address.",
    placeholder = "Thanks for your interest. The list is not open yet, so nothing was saved."
  } = messages;
  const say = (text, error2) => {
    setMessage({ text: "", error: error2 });
    setTimeout(() => setMessage({ text, error: error2 }), 30);
  };
  const submit = async (event) => {
    event.preventDefault();
    const input = field2.current;
    if (!input) return;
    const value = input.value.trim();
    const problem = !value ? empty : !input.checkValidity() ? invalid : "";
    if (problem) {
      say(problem, true);
      input.focus();
      return;
    }
    input.value = "";
    say(onSignUp ? await onSignUp(value) : placeholder, false);
  };
  const clear = () => message2.error && setMessage({ text: "", error: false });
  return /* @__PURE__ */ jsxs("div", { className, children: [
    /* @__PURE__ */ jsx("p", { className: head2, id: `${id}-head`, children: heading }),
    closedNote && !ready && /* @__PURE__ */ jsx("p", { className: closed, children: closedNote }),
    /* @__PURE__ */ jsxs("form", { "aria-labelledby": `${id}-head`, noValidate: true, hidden: !ready, onSubmit: submit, children: [
      /* @__PURE__ */ jsx("label", { className: label, htmlFor: `${id}-email`, children: labels.field ?? "Email address" }),
      /* @__PURE__ */ jsxs("div", { className: row2, children: [
        /* @__PURE__ */ jsx(
          "input",
          {
            ref: field2,
            className: field,
            type: "email",
            id: `${id}-email`,
            name: "email",
            autoComplete: "email",
            inputMode: "email",
            autoCapitalize: "off",
            spellCheck: false,
            required: true,
            "aria-describedby": `${id}-msg`,
            "aria-invalid": message2.error || void 0,
            onInput: clear
          }
        ),
        /* @__PURE__ */ jsx("button", { className: button, type: "submit", children: labels.button ?? "Sign up" })
      ] }),
      /* @__PURE__ */ jsx("p", { className: cx(message, message2.error && error), id: `${id}-msg`, role: "status", children: message2.text })
    ] })
  ] });
}

// src/components/StationLabel/StationLabel.css.ts
var dock = "var(--kr-h32hod0)";
var name = "kr-h32hod6";
var numeral = "kr-h32hod5";
var root6 = "kr-h32hod2";
var state = { clay: "kr-clay-h32hod7", clayHollow: "kr-clayHollow-h32hod8", light: "kr-light-h32hod9", lightHollow: "kr-lightHollow-h32hoda" };
var tag = "kr-h32hod3";

// src/components/StationLabel/StationLabel.tsx
var dockProperty = dock.replace(/^var\((--[^,)]+).*$/, "$1");
function StationLabel({ numeral: numeral2, name: name3, spoken, dock: dock2, tone = "clay", reached = true, className, style, ...rest }) {
  const docked = dock2 === void 0 ? style : { ...style, [dockProperty]: dock2 };
  return /* @__PURE__ */ jsx("p", { ...rest, className: cx(root6, className), style: docked, children: /* @__PURE__ */ jsxs("span", { className: cx(tag, state[reached ? tone : `${tone}Hollow`]), children: [
    /* @__PURE__ */ jsx("span", { className: numeral, "aria-hidden": "true", children: numeral2 }),
    /* @__PURE__ */ jsxs("span", { className: name, children: [
      /* @__PURE__ */ jsx("span", { className: visuallyHidden, children: spoken }),
      name3
    ] })
  ] }) });
}

// src/components/Card/Card.css.ts
var card = "kr-10hlrj53";
var frame = "kr-10hlrj50";
var list3 = "kr-10hlrj51";
var marker = "kr-10hlrj55";
var name2 = "kr-10hlrj54";

// src/components/Card/Card.tsx
function Card({ title: title2, href, level = 3, children, marker: marker2, linkAs, className }) {
  const Heading = `h${level}`;
  const Link = linkAs ?? "a";
  return /* @__PURE__ */ jsxs("li", { className: cx(card, className), children: [
    /* @__PURE__ */ jsx(Heading, { className: name2, children: href ? /* @__PURE__ */ jsx(Link, { href, children: title2 }) : title2 }),
    typeof children === "string" ? /* @__PURE__ */ jsx("p", { children }) : children,
    marker2 && /* @__PURE__ */ jsx("p", { className: marker, children: /* @__PURE__ */ jsx(Link, { href: marker2.href, children: marker2.label }) })
  ] });
}
function Cards({ children, className }) {
  return /* @__PURE__ */ jsx("div", { className: cx(frame, className), children: /* @__PURE__ */ jsx("ul", { className: list3, children }) });
}

// src/components/Bubble/Bubble.tsx
import { useEffect as useEffect5, useRef as useRef4 } from "react";

// src/components/Bubble/Bubble.css.ts
var body = "kr-tspsak3";
var bubble = "kr-tspsak1";
var close = "kr-tspsak5";
var term = "kr-tspsak0";
var title = "kr-tspsak4";
var wide = "kr-tspsak2";

// src/components/Bubble/tips.ts
var HOVER_DELAY = 120;
var LEAVE_DELAY = 200;
var MARGIN = 10;
var GAP = 9;
var open = null;
var pinned = false;
var timerIn = 0;
var timerOut = 0;
var lastY = 0;
var quiet = false;
var attached = 0;
var focusables = (bubble2) => Array.from(bubble2.querySelectorAll("a[href], button")).filter((element) => element.offsetParent !== null);
function hide(refocus) {
  if (!open) return;
  const { trigger, bubble: bubble2 } = open;
  open = null;
  pinned = false;
  bubble2.removeAttribute("data-kr-pinned");
  trigger.setAttribute("aria-expanded", "false");
  try {
    bubble2.hidePopover();
  } catch {
  }
  if (refocus && document.activeElement !== trigger) {
    quiet = true;
    trigger.focus();
  }
}
function place({ trigger, bubble: bubble2 }) {
  const rect = trigger.getBoundingClientRect();
  const width = document.documentElement.clientWidth;
  const height = window.innerHeight;
  bubble2.style.setProperty("--kr-bh", `${Math.max(160, height - 2 * MARGIN)}px`);
  const w = bubble2.offsetWidth;
  const h = bubble2.offsetHeight;
  const x = Math.min(Math.max(MARGIN, rect.left), width - w - MARGIN);
  let y = rect.bottom + GAP;
  if (y + h > height - MARGIN) {
    const above = rect.top - GAP - h;
    y = above >= MARGIN ? above : Math.max(MARGIN, height - h - MARGIN);
  }
  bubble2.style.setProperty("--kr-bx", `${Math.round(x)}px`);
  bubble2.style.setProperty("--kr-by", `${Math.round(y)}px`);
}
function show(pair, pin) {
  if (open && open.trigger !== pair.trigger) hide(false);
  pinned = pin;
  pair.bubble.toggleAttribute("data-kr-pinned", pin);
  open = pair;
  pair.trigger.setAttribute("aria-expanded", "true");
  try {
    if (!pair.bubble.matches(":popover-open")) pair.bubble.showPopover();
  } catch {
  }
  place(pair);
  lastY = window.scrollY;
}
function later() {
  window.clearTimeout(timerOut);
  timerOut = window.setTimeout(() => {
    if (!open || pinned) return;
    const { trigger, bubble: bubble2 } = open;
    const active = document.activeElement;
    if (bubble2.matches(":hover") || trigger.matches(":hover") || bubble2.contains(active) || active === trigger && trigger.matches(":focus-visible"))
      return;
    hide(false);
  }, LEAVE_DELAY);
}
var onKey = (event) => {
  if (event.key === "Escape" && open) hide(true);
};
var onPointer = (event) => {
  const target = event.target;
  if (open && !open.trigger.contains(target) && !open.bubble.contains(target)) hide(false);
};
var onScroll = () => {
  if (open && Math.abs(window.scrollY - lastY) > 24) hide(false);
};
var onResize = () => {
  if (open) hide(false);
};
function listen(on) {
  const method = on ? "addEventListener" : "removeEventListener";
  document[method]("keydown", onKey);
  document[method]("pointerdown", onPointer, { passive: true });
  document[method]("touchstart", onPointer, { passive: true });
  window[method]("scroll", onScroll, { passive: true });
  window[method]("resize", onResize);
}
function tips(trigger, bubble2) {
  if (!("showPopover" in HTMLElement.prototype)) return () => {
  };
  const pair = { trigger, bubble: bubble2 };
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const close2 = bubble2.querySelector("[data-kr-close]");
  bubble2.setAttribute("popover", "manual");
  bubble2.setAttribute("data-kr-tips", "");
  trigger.removeAttribute("popovertarget");
  trigger.setAttribute("aria-controls", bubble2.id);
  trigger.setAttribute("aria-expanded", "false");
  close2?.removeAttribute("autofocus");
  close2?.removeAttribute("popovertarget");
  const listeners = [
    [
      trigger,
      "click",
      (event) => {
        event.preventDefault();
        if (open?.trigger === trigger && pinned) hide(true);
        else show(pair, true);
      }
    ],
    [
      trigger,
      "focus",
      () => {
        if (quiet) {
          quiet = false;
          return;
        }
        if (trigger.matches(":focus-visible")) show(pair, false);
      }
    ],
    [trigger, "blur", later],
    [
      trigger,
      "keydown",
      (event) => {
        if (event.key !== "Tab" || event.shiftKey || open?.trigger !== trigger) return;
        const first = focusables(bubble2)[0];
        if (first) {
          event.preventDefault();
          first.focus();
        }
      }
    ],
    [bubble2, "pointerenter", () => window.clearTimeout(timerOut)],
    [bubble2, "pointerleave", later],
    [bubble2, "focusin", () => window.clearTimeout(timerOut)],
    [bubble2, "focusout", later],
    [
      bubble2,
      "keydown",
      (event) => {
        const key = event;
        if (key.key !== "Tab") return;
        const all = focusables(bubble2);
        const active = document.activeElement;
        if (!key.shiftKey && active === all[all.length - 1] || key.shiftKey && active === all[0]) {
          event.preventDefault();
          trigger.focus();
        }
      }
    ],
    [
      bubble2,
      "click",
      (event) => {
        if (event.target.closest("a")) hide(false);
      }
    ]
  ];
  if (close2) listeners.push([close2, "click", () => hide(true)]);
  if (canHover) {
    listeners.push(
      [
        trigger,
        "pointerenter",
        () => {
          window.clearTimeout(timerOut);
          window.clearTimeout(timerIn);
          timerIn = window.setTimeout(() => {
            if (open?.trigger !== trigger) show(pair, false);
          }, HOVER_DELAY);
        }
      ],
      [
        trigger,
        "pointerleave",
        () => {
          window.clearTimeout(timerIn);
          later();
        }
      ]
    );
  }
  for (const [target, type, listener] of listeners) target.addEventListener(type, listener);
  if (attached++ === 0) listen(true);
  return () => {
    if (open?.trigger === trigger) hide(false);
    for (const [target, type, listener] of listeners) target.removeEventListener(type, listener);
    if (--attached === 0) listen(false);
    bubble2.setAttribute("popover", "auto");
    bubble2.removeAttribute("data-kr-tips");
    trigger.setAttribute("popovertarget", bubble2.id);
    trigger.removeAttribute("aria-expanded");
    close2?.setAttribute("popovertarget", bubble2.id);
    close2?.setAttribute("autofocus", "");
  };
}

// src/components/Bubble/Bubble.tsx
function Term({ bubble: bubble2, children, className, ...rest }) {
  const ref = useRef4(null);
  useEffect5(() => {
    const trigger = ref.current;
    const target = document.getElementById(bubble2);
    if (!trigger || !target) return;
    return tips(trigger, target);
  }, [bubble2]);
  return /* @__PURE__ */ jsx("button", { ...rest, ref, type: "button", className: cx(term, className), popoverTarget: bubble2, children });
}
function Bubble({ id, title: title2, children, wide: wide2, closeLabel = "Close", className }) {
  const titleId = `${id}-title`;
  return /* @__PURE__ */ jsxs("div", { id, popover: "auto", role: "note", "aria-labelledby": titleId, className: cx(bubble, wide2 && wide, className), children: [
    /* @__PURE__ */ jsx("p", { className: title, id: titleId, children: title2 }),
    /* @__PURE__ */ jsx("div", { className: body, children }),
    /* @__PURE__ */ jsx(
      "button",
      {
        type: "button",
        className: close,
        popoverTarget: id,
        popoverTargetAction: "hide",
        autoFocus: true,
        "data-kr-close": "",
        children: closeLabel
      }
    )
  ] });
}
export {
  Bubble,
  Card,
  Cards,
  FONT_HOST,
  Footer,
  GitHubMark,
  Header,
  HeaderVeil,
  ISLAND_SHRINK,
  Lockup,
  Sender,
  Sign,
  SignUpForm,
  Signs,
  StationLabel,
  Surface,
  Term,
  aheadOf,
  followGround,
  groundAt,
  islandOpen,
  media,
  palette,
  readGrounds,
  surface,
  surfaceValues,
  vars
};
