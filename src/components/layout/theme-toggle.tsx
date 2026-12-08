"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { Button } from "@/components/ui/button";
import { themeStorageKey } from "@/config/theme";

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.dataset.theme === "dark");
  }, []);

  function toggleTheme(event: MouseEvent<HTMLButtonElement>) {
    const root = document.documentElement;
    if (root.hasAttribute("data-theme-reveal")) return;
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    function applyTheme() {
      root.dataset.theme = nextTheme;
      setIsDark(nextTheme === "dark");

      try {
        localStorage.setItem(themeStorageKey, nextTheme);
      } catch {
        // The switch still works when the browser blocks storage.
      }
    }

    if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      applyTheme();
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    root.style.setProperty("--theme-reveal-x", `${bounds.left + bounds.width / 2}px`);
    root.style.setProperty("--theme-reveal-y", `${bounds.top + bounds.height / 2}px`);
    root.setAttribute("data-theme-reveal", "");
    const transition = document.startViewTransition(() => flushSync(applyTheme));
    function clearReveal() {
      root.removeAttribute("data-theme-reveal");
      root.style.removeProperty("--theme-reveal-x");
      root.style.removeProperty("--theme-reveal-y");
    }
    void transition.finished.then(clearReveal, clearReveal);
  }

  return (
    <Button
      type="button"
      variant="outline"
      className="theme-toggle size-11 rounded-full border-0 bg-transparent p-0 text-primary shadow-none hover:bg-accent"
      aria-label="Dark mode"
      aria-pressed={isDark}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggleTheme}
    >
      <svg className="theme-moon size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
        <path d="M17.6 15.8a7.5 7.5 0 0 1-9.4-9.4 8 8 0 1 0 9.4 9.4Z" />
        <path d="M17 3v6m-3-3h6" />
      </svg>
      <svg className="theme-sun size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2m0 15v2m9.5-9.5h-2m-15 0h-2m16.2-6.7-1.4 1.4M6.7 17.3l-1.4 1.4m13.4 0-1.4-1.4M6.7 6.7 5.3 5.3" />
      </svg>
    </Button>
  );
}
