"use client";

import { useEffect } from "react";

type Setting = "system" | "light" | "dark";

// Shared with the blog, which is on the same host, so a choice holds on both.
const STORAGE_KEY = "theme";
const NEXT: Record<Setting, Setting> = { system: "light", light: "dark", dark: "system" };

function apply(setting: Setting) {
  const root = document.documentElement;
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  root.classList.add("theme-switching");
  root.dataset.themeSetting = setting;
  root.dataset.theme = setting === "system" ? (systemDark ? "dark" : "light") : setting;
  void document.body.offsetWidth; // apply the new colors while transitions are off
  root.classList.remove("theme-switching");
}

/** Applies a setting with the page fading from the old colors to the new ones. */
function fadeTo(setting: Setting) {
  if (!document.startViewTransition) return apply(setting);
  document.startViewTransition(() => apply(setting));
}

/**
 * One button for three settings: system, light and dark. The initial setting is applied before
 * paint by the inline script in the root layout, and CSS shows the icon of the current one. The
 * icons are Tabler's (MIT license).
 */
export default function ThemeSwitcher() {
  useEffect(() => {
    const system = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (document.documentElement.dataset.themeSetting === "system") fadeTo("system");
    };
    system.addEventListener("change", onChange);
    return () => system.removeEventListener("change", onChange);
  }, []);

  function cycle() {
    const next = NEXT[document.documentElement.dataset.themeSetting as Setting] ?? "light";
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {}
    fadeTo(next);
  }

  return (
    <button
      type="button"
      className="theme-toggle"
      title="Change theme"
      aria-label="Change theme"
      onClick={cycle}
    >
      <svg className="icon-system" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9.173 14.83a4 4 0 1 1 5.657 -5.657" />
        <path d="M11.294 12.707l.174 .247a7.5 7.5 0 0 0 8.845 2.492a9 9 0 0 1 -14.671 2.914" />
        <path d="M3 12h1" />
        <path d="M12 3v1" />
        <path d="M5.6 5.6l.7 .7" />
        <path d="M3 21l18 -18" />
      </svg>
      <svg className="icon-light" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 19a1 1 0 0 1 .993 .883l.007 .117v1a1 1 0 0 1 -1.993 .117l-.007 -.117v-1a1 1 0 0 1 1 -1z" />
        <path d="M18.313 16.91l.094 .083l.7 .7a1 1 0 0 1 -1.32 1.497l-.094 -.083l-.7 -.7a1 1 0 0 1 1.218 -1.567l.102 .07z" />
        <path d="M7.007 16.993a1 1 0 0 1 .083 1.32l-.083 .094l-.7 .7a1 1 0 0 1 -1.497 -1.32l.083 -.094l.7 -.7a1 1 0 0 1 1.414 0z" />
        <path d="M4 11a1 1 0 0 1 .117 1.993l-.117 .007h-1a1 1 0 0 1 -.117 -1.993l.117 -.007h1z" />
        <path d="M21 11a1 1 0 0 1 .117 1.993l-.117 .007h-1a1 1 0 0 1 -.117 -1.993l.117 -.007h1z" />
        <path d="M6.213 4.81l.094 .083l.7 .7a1 1 0 0 1 -1.32 1.497l-.094 -.083l-.7 -.7a1 1 0 0 1 1.217 -1.567l.102 .07z" />
        <path d="M19.107 4.893a1 1 0 0 1 .083 1.32l-.083 .094l-.7 .7a1 1 0 0 1 -1.497 -1.32l.083 -.094l.7 -.7a1 1 0 0 1 1.414 0z" />
        <path d="M12 2a1 1 0 0 1 .993 .883l.007 .117v1a1 1 0 0 1 -1.993 .117l-.007 -.117v-1a1 1 0 0 1 1 -1z" />
        <path d="M12 7a5 5 0 1 1 -4.995 5.217l-.005 -.217l.005 -.217a5 5 0 0 1 4.995 -4.783z" />
      </svg>
      <svg className="icon-dark" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 1.992a10 10 0 1 0 9.236 13.838c.341 -.82 -.476 -1.644 -1.298 -1.31a6.5 6.5 0 0 1 -6.864 -10.787l.077 -.08c.551 -.63 .113 -1.653 -.758 -1.653h-.266l-.068 -.006l-.06 -.002z" />
      </svg>
    </button>
  );
}
