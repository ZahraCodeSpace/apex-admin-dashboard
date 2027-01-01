"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Settings } from "lucide-react";

import Sidebar from "./Sidebar";
import Header from "./Header";
import PortfolioFooter from "./PortfolioFooter";
import ThemeCustomizer from "./ThemeCustomizer";

import { Button } from "@/components/ui/button";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";

const DEFAULT_SETTINGS = {
  primaryColor: "#7367f0",
  mode: "light",
  skin: "default",
  semiDark: false,
  sidebarCollapsed: false,
  contentWidth: "wide",
  direction: "ltr",
  textScale: 100,
};

export default function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [settingsReady, setSettingsReady] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const pathname = usePathname();

  const isRTL = settings.direction === "rtl";

  const toggleSidebar = () => {
    setSidebarOpen((open) => !open);
  };

  const updateSettings = useCallback((changes) => {
    setSettings((current) => ({
      ...current,
      ...changes,
    }));
  }, []);

  const resetSettings = () => {
    setSettings({ ...DEFAULT_SETTINGS });
  };

  // Restore saved preferences.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("apex-theme-settings");

      if (saved) {
        const parsed = JSON.parse(saved);

        setSettings({
          ...DEFAULT_SETTINGS,
          ...parsed,
        });
      }
    } catch (error) {
      console.error("Could not restore APEX settings:", error);
    } finally {
      setSettingsReady(true);
    }
  }, []);

  // Apply and persist theme preferences.
  useEffect(() => {
    if (!settingsReady) return;

    const root = document.documentElement;
    const primary = settings.primaryColor;

    try {
      window.localStorage.setItem(
        "apex-theme-settings",
        JSON.stringify(settings)
      );
    } catch (error) {
      console.error("Could not save APEX settings:", error);
    }

    // Apply global primary color variables.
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

    // Generate theme-aware soft surfaces and active states.
    const updateSoftColor = (isDark) => {
      const softColor = isDark
        ? `color-mix(in srgb, ${primary} 18%, #292e42)`
        : `color-mix(in srgb, ${primary} 10%, white)`;

      const activeColor = isDark
        ? `color-mix(in srgb, ${primary} 32%, #292e42)`
        : `color-mix(in srgb, ${primary} 28%, white)`;

      root.style.setProperty("--apex-primary-soft", softColor);
      root.style.setProperty("--accent", softColor);
      root.style.setProperty("--sidebar-accent", softColor);
      root.style.setProperty("--apex-primary-active-bg", activeColor);

      root.style.setProperty(
        "--apex-primary-contrast",
        isDark ? "#f0edf6" : "#292536"
      );
    };

    // Apply skin and layout settings.
    root.dataset.apexSkin = settings.skin;
    root.dataset.apexSemiDark = String(settings.semiDark);
    root.dataset.apexDirection = settings.direction;

    root.dir = settings.direction;
    root.style.fontSize = `${settings.textScale}%`;

    // Light / Dark / System mode.
    let mediaQuery;
    let handleSystemTheme;

    const applyDarkMode = (isDark) => {
      setIsDarkMode(isDark);
      root.classList.toggle("dark", isDark);
      updateSoftColor(isDark);
    };

    if (settings.mode === "system") {
      mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

      handleSystemTheme = (event) => {
        applyDarkMode(event.matches);
      };

      handleSystemTheme(mediaQuery);

      mediaQuery.addEventListener("change", handleSystemTheme);
    } else {
      applyDarkMode(settings.mode === "dark");
    }

    return () => {
      if (mediaQuery && handleSystemTheme) {
        mediaQuery.removeEventListener("change", handleSystemTheme);
      }
    };
  }, [settings, settingsReady]);

  const contentOffsetClass = isRTL
    ? settings.sidebarCollapsed
      ? "md:ml-0 md:mr-[84px]"
      : "md:ml-0 md:mr-[280px]"
    : settings.sidebarCollapsed
      ? "md:ml-[84px] md:mr-0"
      : "md:ml-[280px] md:mr-0";

  return (
    <div
      data-apex-theme-root="true"
      className="min-h-screen bg-background text-foreground"
      dir={settings.direction}
    >
      {/* Desktop Sidebar */}
      <Sidebar
        collapsed={settings.sidebarCollapsed}
        semiDark={settings.semiDark}
        direction={settings.direction}
      />

      {/* Mobile Sidebar */}
      <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
        <SheetContent
          side={isRTL ? "right" : "left"}
          showCloseButton={false}
          className="z-[700] w-[280px] max-w-[280px] border-r border-[#e7e7e9] p-0"
        >
          <SheetTitle className="sr-only">
            APEX Navigation
          </SheetTitle>

          <SheetDescription className="sr-only">
            Main navigation menu
          </SheetDescription>

          <Sidebar
            mobile
            semiDark={settings.semiDark}
            direction={settings.direction}
            onNavigate={() => setSidebarOpen(false)}
          />
        </SheetContent>
      </Sheet>

      {/* Main Content */}
      <div className={`min-h-screen ${contentOffsetClass}`}>
        <div className="sticky top-0 z-[40] bg-background px-4 pt-4 sm:px-6 lg:px-7">
          <Header
            onMenuClick={toggleSidebar}
            sidebarOpen={sidebarOpen}
            darkMode={isDarkMode}
            onToggleTheme={() =>
              updateSettings({ mode: isDarkMode ? "light" : "dark" })
            }
          />
        </div>

        <div className="px-4 sm:px-6 lg:px-7">
          <div
            className="mx-auto w-full"
            style={{
              maxWidth:
                settings.contentWidth === "compact"
                  ? "1320px"
                  : "none",
            }}
          >
<main className="pb-10 pt-[18px]">              <div
                key={pathname}
                className="apex-page-transition"
              >
                {children}
              </div>
            </main>
          </div>
        </div>

        <PortfolioFooter />
      </div>

      {/* Fixed Settings Button */}
      <Button
        type="button"
        variant="default"
        size="icon"
        aria-label="Open theme customization"
        onClick={() => setSettingsOpen(true)}
        className="fixed right-0 top-[31%] z-[800] h-10 w-10 rounded-l-lg rounded-r-none bg-[#7367f0] text-white shadow-lg hover:bg-[var(--apex-primary-hover)]"
      >
        <Settings size={20} />
      </Button>

      {/* Theme Customizer */}
      <ThemeCustomizer
        open={settingsOpen}
        onOpenChange={setSettingsOpen}
        settings={settings}
        onChange={updateSettings}
        onReset={resetSettings}
      />
    </div>
  );
}