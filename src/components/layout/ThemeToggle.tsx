"use client";

import { Moon, Sun } from "lucide-react";

// Flips between light and dark and remembers the choice. Until the visitor
// picks one, the site follows the OS setting. Both icons are rendered and CSS
// shows the right one, so server and client markup always match.
export function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const current =
      root.dataset.theme ?? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage blocked: the choice lasts for this page only.
    }
  };

  return (
    <button type="button" className="theme-toggle" onClick={toggle} aria-label="Toggle dark mode" title="Toggle dark mode">
      <Moon aria-hidden="true" size={18} className="theme-toggle__moon" />
      <Sun aria-hidden="true" size={18} className="theme-toggle__sun" />
    </button>
  );
}
