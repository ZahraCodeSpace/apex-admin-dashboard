"use client";

import { useEffect } from "react";

export default function ThemePreferenceBootstrap() {
  useEffect(() => {
    let mediaQuery;
    let onSystemChange;

    try {
      const saved = JSON.parse(
        window.localStorage.getItem("apex-theme-settings") || "null"
      );

      if (!saved || typeof saved !== "object") return;

      const root = document.documentElement;
      const primary = /^#[0-9a-f]{6}$/i.test(saved.primaryColor || "")
        ? saved.primaryColor
        : "#7367f0";

      root.style.setProperty("--apex-primary", primary);
      root.style.setProperty("--primary", primary);
      root.style.setProperty("--ring", primary);
      root.style.setProperty("--sidebar-primary", primary);
      root.style.setProperty("--sidebar-ring", primary);
      root.style.setProperty("--chart-1", primary);
      root.style.setProperty("--accent-foreground", primary);
      root.style.setProperty("--sidebar-accent-foreground", primary);
      root.style.setProperty(
        "--apex-primary-hover",
        `color-mix(in srgb, ${primary} 86%, black)`
      );
      root.style.setProperty(
        "--apex-primary-shadow",
        `color-mix(in srgb, ${primary} 20%, transparent)`
      );
      root.style.setProperty(
        "--apex-primary-border",
        `color-mix(in srgb, ${primary} 30%, transparent)`
      );

      const applyMode = (isDark) => {
        root.classList.toggle("dark", isDark);

        const soft = isDark
          ? `color-mix(in srgb, ${primary} 18%, #292e42)`
          : `color-mix(in srgb, ${primary} 10%, white)`;

        const active = isDark
          ? `color-mix(in srgb, ${primary} 32%, #292e42)`
          : `color-mix(in srgb, ${primary} 28%, white)`;

        root.style.setProperty("--apex-primary-soft", soft);
        root.style.setProperty("--accent", soft);
        root.style.setProperty("--sidebar-accent", soft);
        root.style.setProperty("--apex-primary-active-bg", active);
        root.style.setProperty(
          "--apex-primary-contrast",
          isDark ? "#f0edf6" : "#292536"
        );
      };

      root.dataset.apexSkin = saved.skin || "default";

      if (saved.direction === "rtl" || saved.direction === "ltr") {
        root.dir = saved.direction;
        root.dataset.apexDirection = saved.direction;
      }

      if (Number.isFinite(Number(saved.textScale))) {
        root.style.fontSize = `${Number(saved.textScale)}%`;
      }

      if (saved.mode === "system") {
        mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
        onSystemChange = (event) => applyMode(event.matches);

        onSystemChange(mediaQuery);
        mediaQuery.addEventListener("change", onSystemChange);
      } else {
        applyMode(saved.mode === "dark");
      }
    } catch (error) {
      console.warn("Could not apply saved APEX theme preferences:", error);
    }

    return () => {
      if (mediaQuery && onSystemChange) {
        mediaQuery.removeEventListener("change", onSystemChange);
      }
    };
  }, []);

  return null;
}