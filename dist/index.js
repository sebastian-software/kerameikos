// src/tokens/vars.css.ts
var vars = { color: { stone: "var(--kr-color-stone)", stoneLight: "var(--kr-color-stone-light)", ink: "var(--kr-color-ink)", ink2: "var(--kr-color-ink2)", clay: "var(--kr-color-clay)", clayLine: "var(--kr-color-clay-line)", clayDeep: "var(--kr-color-clay-deep)", clayWash: "var(--kr-color-clay-wash)", clayLight: "var(--kr-color-clay-light)", green: "var(--kr-color-green)", greenText: "var(--kr-color-green-text)", greenDeep: "var(--kr-color-green-deep)", greenDarker: "var(--kr-color-green-darker)", greenLight: "var(--kr-color-green-light)", sage: "var(--kr-color-sage)", sageLight: "var(--kr-color-sage-light)", wax: "var(--kr-color-wax)", waxInk: "var(--kr-color-wax-ink)", waxDim: "var(--kr-color-wax-dim)", wood: "var(--kr-color-wood)", blue: "var(--kr-color-blue)", note: "var(--kr-color-note)", plate: "var(--kr-color-plate)" }, surface: { ground: "var(--kr-surface-ground)", groundColor: "var(--kr-surface-ground-color)", ink: "var(--kr-surface-ink)", inkSoft: "var(--kr-surface-ink-soft)", link: "var(--kr-surface-link)", linkHover: "var(--kr-surface-link-hover)", label: "var(--kr-surface-label)", accent: "var(--kr-surface-accent)", onAccent: "var(--kr-surface-on-accent)", line: "var(--kr-surface-line)", rule: "var(--kr-surface-rule)", focus: "var(--kr-surface-focus)" }, font: { inscription: "var(--kr-font-inscription)", voice: "var(--kr-font-voice)", information: "var(--kr-font-information)", code: "var(--kr-font-code)" }, weight: { regular: "var(--kr-weight-regular)", medium: "var(--kr-weight-medium)", semibold: "var(--kr-weight-semibold)" }, caps: { inscription: "var(--kr-caps-inscription)", stopName: "var(--kr-caps-stop-name)", wordmark: "var(--kr-caps-wordmark)", label: "var(--kr-caps-label)" }, lineHeight: { body: "var(--kr-line-height-body)", tight: "var(--kr-line-height-tight)", snug: "var(--kr-line-height-snug)", voice: "var(--kr-line-height-voice)" }, step: { "0": "var(--kr-step-0)", "1": "var(--kr-step-1)", "2": "var(--kr-step-2)", "3": "var(--kr-step-3)", "4": "var(--kr-step-4)", "5": "var(--kr-step-5)", "6": "var(--kr-step-6)", "7": "var(--kr-step-7)", "8": "var(--kr-step-8)", "9": "var(--kr-step-9)", "-2": "var(--kr-step--2)", "-1": "var(--kr-step--1)" }, space: { xs: "var(--kr-space-xs)", s: "var(--kr-space-s)", m: "var(--kr-space-m)", l: "var(--kr-space-l)", xl: "var(--kr-space-xl)", xxl: "var(--kr-space-xxl)" }, layout: { page: "var(--kr-layout-page)", inset: "var(--kr-layout-inset)", edge: "var(--kr-layout-edge)" }, radius: { hair: "var(--kr-radius-hair)", chip: "var(--kr-radius-chip)", plate: "var(--kr-radius-plate)", tag: "var(--kr-radius-tag)", round: "var(--kr-radius-round)" }, shadow: { paper: "var(--kr-shadow-paper)", card: "var(--kr-shadow-card)", menu: "var(--kr-shadow-menu)", bubble: "var(--kr-shadow-bubble)", tag: "var(--kr-shadow-tag)", plate: "var(--kr-shadow-plate)", seal: "var(--kr-shadow-seal)" }, texture: { paper: "var(--kr-texture-paper)", note: "var(--kr-texture-note)", clay: "var(--kr-texture-clay)", clayDeep: "var(--kr-texture-clay-deep)", wax: "var(--kr-texture-wax)" }, motion: { quick: "var(--kr-motion-quick)", nudge: "var(--kr-motion-nudge)", open: "var(--kr-motion-open)", reach: "var(--kr-motion-reach)", arrive: "var(--kr-motion-arrive)", ease: "var(--kr-motion-ease)", easeArrive: "var(--kr-motion-ease-arrive)", hoverDelay: "var(--kr-motion-hover-delay)", leaveDelay: "var(--kr-motion-leave-delay)", stagger: "var(--kr-motion-stagger)" } };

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
  line: palette.clayLine,
  rule: "rgba(22, 36, 47, 0.14)",
  focus: palette.blue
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
var surfaceValues = { stone: { ground: 'linear-gradient(rgba(249, 245, 236, 0.42), rgba(249, 245, 236, 0.42)), url("../assets/surfaces/stone.jpg") 0 0 / 34rem, #f3eee3', groundColor: "#f3eee3", ink: "#16242f", inkSoft: "#44515a", link: "#16242f", linkHover: "#8a3d22", label: "#8a3d22", accent: "#a94b29", onAccent: "#fff8ef", line: "#b5522e", rule: "rgba(22, 36, 47, 0.14)", focus: "#3d5a7a" }, clay: { ground: 'linear-gradient(rgba(122, 44, 20, 0.6), rgba(122, 44, 20, 0.6)), url("../assets/surfaces/clay.jpg") 0 0 / 30rem, #86361d', groundColor: "#86361d", ink: "#f8f2e4", inkSoft: "#fbece0", link: "#f8f2e4", linkHover: "#fff8ef", label: "#fbece0", accent: "#fff3e6", onAccent: "#8a3d22", line: "#f3b793", rule: "rgba(255, 236, 220, 0.36)", focus: "#f7f0e1" }, forest: { ground: 'linear-gradient(rgba(44, 58, 37, 0.74), rgba(44, 58, 37, 0.74)), url("../assets/surfaces/forest.jpg") 0 0 / 20rem, #2c3a25', groundColor: "#2c3a25", ink: "#f4efe1", inkSoft: "#ece7d6", link: "#f4efe1", linkHover: "#f3b793", label: "#c8d4a2", accent: "#f3b793", onAccent: "#2b170c", line: "#f3b793", rule: "rgba(200, 212, 162, 0.42)", focus: "#f3b793" }, forestDark: { ground: "#212c1c", groundColor: "#212c1c", ink: "#d9d6c6", inkSoft: "#c9c6b6", link: "#f1ecdd", linkHover: "#f3b793", label: "#c8d4a2", accent: "#f3b793", onAccent: "#2b170c", line: "#f3b793", rule: "rgba(241, 236, 221, 0.35)", focus: "#f3b793" }, wax: { ground: "#2f2620", groundColor: "#2f2620", ink: "#d8cdbb", inkSoft: "#b9a68c", link: "#efe5d3", linkHover: "#f3b793", label: "#b9a68c", accent: "#f3b793", onAccent: "#2b170c", line: "#f3b793", rule: "rgba(239, 229, 211, 0.3)", focus: "#f3b793" } };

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
var size = { header: "kr-header-14fl5up4", footer: "kr-footer-14fl5up5" };
var wordmarkImage = "kr-14fl5up7";
var wordmarkText = "kr-14fl5up8";

// src/components/Lockup/Lockup.tsx
function Lockup({ name, emblem, wordmark, size: size2 = "header", href, linkAs, label, className, ...rest }) {
  const Element = href === void 0 ? "span" : linkAs ?? "a";
  const linked = href !== void 0;
  return /* @__PURE__ */ jsxs(
    Element,
    {
      ...rest,
      ...linked ? { href, "aria-label": label ?? name } : {},
      className: cx(root, size[size2], className),
      children: [
        /* @__PURE__ */ jsx("img", { className: emblemImage, src: emblem, alt: "", width: 240, height: 240, decoding: "async" }),
        wordmark ? /* @__PURE__ */ jsx("img", { className: wordmarkImage, src: wordmark, alt: linked ? "" : name, decoding: "async" }) : /* @__PURE__ */ jsx("span", { className: wordmarkText, "aria-hidden": linked || void 0, children: name })
      ]
    }
  );
}

// src/components/Header/Header.tsx
import { useId, useRef } from "react";

// src/a11y.css.ts
var visuallyHidden = "kr-19wc5ep0";

// src/components/Header/Header.css.ts
var current = "kr-ny0k0ud";
var drop = "kr-ny0k0u5";
var icon = "kr-ny0k0u4";
var inner = "kr-ny0k0u1";
var item = "kr-ny0k0uc";
var language = "kr-ny0k0u6";
var list = "kr-ny0k0ub";
var menu = "kr-ny0k0u7";
var menuSummary = "kr-ny0k0u9";
var menuWord = "kr-ny0k0ua";
var nav = "kr-ny0k0u2";
var navLink = "kr-ny0k0u3";
var root2 = "kr-ny0k0u0";
var summary = "kr-ny0k0u8";
var unavailable = "kr-ny0k0ue";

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
import { useEffect } from "react";
function useDropdowns(container) {
  useEffect(() => {
    const root3 = container.current;
    if (!root3) return;
    const drops = () => [...root3.querySelectorAll("details")];
    const onClick = (event) => {
      for (const drop2 of drops()) if (drop2.open && !drop2.contains(event.target)) drop2.open = false;
    };
    const onKey = (event) => {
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
    document.addEventListener("keydown", onKey);
    root3.addEventListener("toggle", onToggle, true);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
      root3.removeEventListener("toggle", onToggle, true);
    };
  }, [container]);
}

// src/components/Header/Header.tsx
function Header({ lockup, links, github, languages = [], navLabel, labels = {}, linkAs, className }) {
  const ref = useRef(null);
  useDropdowns(ref);
  const group = useId();
  const Link = linkAs ?? "a";
  const { language: languageWord = "Language", unavailable: unavailable2 = "not available yet", menu: menu2 = "Menu" } = labels;
  const current2 = languages.find((language2) => language2.current) ?? languages[0];
  const githubLabel = github?.label ?? "GitHub";
  return /* @__PURE__ */ jsx("header", { ref, className: cx(root2, className), children: /* @__PURE__ */ jsxs("div", { className: inner, children: [
    lockup,
    /* @__PURE__ */ jsxs("nav", { className: nav, "aria-label": navLabel, children: [
      links.map((link) => /* @__PURE__ */ jsx(Link, { className: navLink, href: link.href, children: link.label }, link.href)),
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
        links.map((link) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { className: item, href: link.href, children: link.label }) }, link.href)),
        github && /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("a", { className: item, href: github.href, rel: "noopener", children: [
          /* @__PURE__ */ jsx(GitHubMark, {}),
          githubLabel
        ] }) })
      ] })
    ] })
  ] }) });
}
export {
  FONT_HOST,
  Header,
  Lockup,
  Surface,
  media,
  palette,
  surface,
  surfaceValues,
  vars
};
