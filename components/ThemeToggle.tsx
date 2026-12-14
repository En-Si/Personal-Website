"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

function applyTheme(theme: "dark" | "light") {
  document.documentElement.classList.toggle("dark", theme === "dark");
  document.documentElement.classList.toggle("light", theme === "light");
  localStorage.setItem("theme", theme);
}

function readStoredTheme(): "dark" | "light" {
  if (typeof window === "undefined") return "light";
  return localStorage.getItem("theme") === "dark" ? "dark" : "light";
}

export function ThemeToggle() {
  const t = useTranslations("nav");
  const [theme, setTheme] = useState<"dark" | "light">(readStoredTheme);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  return (
    <button
      type="button"
      suppressHydrationWarning
      onClick={() => {
        setTheme((current) => (current === "light" ? "dark" : "light"));
      }}
      className="inline-flex items-center gap-1.5 rounded-full bg-card px-3 py-1 text-xs font-medium text-foreground ring-1 ring-line/80 hover:text-accent"
      aria-label={theme === "light" ? t("nox") : t("lumos")}
    >
      <span aria-hidden>{theme === "light" ? "☀" : "☾"}</span>
      {theme === "light" ? t("lumos") : t("nox")}
    </button>
  );
}
