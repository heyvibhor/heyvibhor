"use client";
import { Moon, Sun } from "lucide-react";
export function Theme() {
  return (
    <button
      className="theme"
      aria-label="Toggle dark mode"
      onClick={() => {
        const root = document.documentElement;
        const dark = getComputedStyle(root).colorScheme === "dark";
        root.dataset.theme = dark ? "light" : "dark";
        try {
          localStorage.setItem("theme", root.dataset.theme);
        } catch {}
      }}
    >
      <Moon size={19} />
      <Sun size={19} />
    </button>
  );
}
