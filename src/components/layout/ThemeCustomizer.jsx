"use client";

import {
  Check,
  Sun,
  Moon,
  Monitor,
  RotateCcw,
  PanelLeft,
  Maximize2,
  Minimize2,
  Globe,
} from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";

const PRESET_COLORS = [
  "#7367f0",
  "#119b91",
  "#ffad20",
  "#ea4269",
  "#2894df",
];

const MODES = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
];

function SectionTitle({ children }) {
  return (
    <p className="mb-3 text-[10px] font-bold uppercase tracking-[1px] text-[#a5a3ae]">
      {children}
    </p>
  );
}

function ChoiceButton({
  active,
  onClick,
  icon: Icon,
  title,
  description,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`relative flex min-w-0 flex-1 flex-col items-center justify-center gap-2 rounded-lg border p-3 text-center transition-all ${
        active
          ? "border-[var(--apex-primary)] bg-[#f5f3ff] text-[var(--apex-primary)] shadow-[0_2px_7px_color-mix(in_srgb,var(--apex-primary)_18%,transparent)]"
          : "border-[#ebe9f1] bg-white text-[#6f6b7d] hover:border-[#c9c3f6] hover:bg-[#faf9ff]"
      }`}
    >
      {Icon && <Icon size={19} strokeWidth={1.8} />}

      <span className="text-[12px] font-semibold">{title}</span>

      {description && (
        <span className="text-[10px] text-[#a5a3ae]">
          {description}
        </span>
      )}

      {active && (
        <span className="absolute right-2 top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--apex-primary)] text-white">
          <Check size={10} />
        </span>
      )}
    </button>
  );
}

export default function ThemeCustomizer({
  open,
  onOpenChange,
  settings,
  onChange,
  onReset,
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        showCloseButton={false}
        className="z-[850] flex h-dvh w-[380px] max-w-[92vw] flex-col border-l border-[#ebe9f1] bg-white p-0 shadow-2xl"
      >
        <SheetTitle className="sr-only">
          Theme Customizer
        </SheetTitle>

        <SheetDescription className="sr-only">
          Customize the appearance and layout of the APEX dashboard.
        </SheetDescription>

        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-[#ebe9f1] px-5 py-4">
          <div>
            <h2 className="text-[16px] font-bold text-[#5d596c]">
              Theme Customizer
            </h2>

            <p className="mt-1 text-[11px] text-[#a5a3ae]">
              Customize & Preview in Real Time
            </p>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onReset}
              title="Reset settings"
              aria-label="Reset settings"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-[#858196] transition-colors hover:bg-[#f5f3ff] hover:text-[var(--apex-primary)]"
            >
              <RotateCcw size={17} />
            </button>

            <button
              type="button"
              onClick={() => onOpenChange(false)}
              title="Close settings"
              aria-label="Close settings"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-[#858196] transition-colors hover:bg-[#fff0f0] hover:text-[#ea5455]"
            >
              <span className="text-[22px] leading-none">×</span>
            </button>
          </div>
        </div>

        {/* Scrollable Settings */}
        <div className="apex-scrollbar min-h-0 flex-1 overflow-y-auto px-5 py-5">
          {/* THEMING */}
          <div>
            <div className="mb-4 inline-flex rounded bg-[#f1efff] px-2 py-1">
              <span className="text-[10px] font-bold text-[var(--apex-primary)]">
                THEMING
              </span>
            </div>

            {/* Primary Color */}
            <SectionTitle>Primary Color</SectionTitle>

            <div className="flex flex-wrap items-center gap-2.5">
              {PRESET_COLORS.map((color) => {
                const active =
                  settings.primaryColor.toLowerCase() === color.toLowerCase();

                return (
                  <button
                    key={color}
                    type="button"
                    onClick={() => onChange({ primaryColor: color })}
                    aria-label={`Select color ${color}`}
                    aria-pressed={active}
                    className={`flex h-9 w-9 items-center justify-center rounded-lg border-2 transition-all hover:scale-105 ${
                      active
                        ? "border-[var(--apex-primary)] ring-2 ring-[var(--apex-primary)]/15"
                        : "border-[#ebe9f1]"
                    }`}
                    style={{ backgroundColor: color }}
                  >
                    {active && (
                      <Check size={17} className="text-white drop-shadow" />
                    )}
                  </button>
                );
              })}

              <label
                title="Choose custom color"
                className="relative flex h-9 w-9 cursor-pointer items-center justify-center overflow-hidden rounded-lg border border-[#ebe9f1] bg-white text-[#6f6b7d] hover:border-[var(--apex-primary)]"
              >
                <input
                  type="color"
                  value={settings.primaryColor}
                  onChange={(event) =>
                    onChange({ primaryColor: event.target.value })
                  }
                  aria-label="Choose custom primary color"
                  className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                />

                <span className="pointer-events-none text-[19px]">✎</span>
              </label>
            </div>

            <p className="mt-2 text-[10px] text-[#a5a3ae]">
              Select a preset or choose your own color.
            </p>

            {/* Mode */}
            <div className="mt-6">
              <SectionTitle>Mode</SectionTitle>

              <div className="grid grid-cols-3 gap-2">
                {MODES.map((mode) => (
                  <ChoiceButton
                    key={mode.value}
                    title={mode.label}
                    icon={mode.icon}
                    active={settings.mode === mode.value}
                    onClick={() => onChange({ mode: mode.value })}
                  />
                ))}
              </div>
            </div>

            {/* Skin */}
            <div className="mt-6">
              <SectionTitle>Skin</SectionTitle>

              <div className="grid grid-cols-2 gap-3">
                <ChoiceButton
                  title="Default"
                  description="Soft shadows"
                  icon={Monitor}
                  active={settings.skin === "default"}
                  onClick={() => onChange({ skin: "default" })}
                />

                <ChoiceButton
                  title="Bordered"
                  description="Defined borders"
                  icon={PanelLeft}
                  active={settings.skin === "bordered"}
                  onClick={() => onChange({ skin: "bordered" })}
                />
              </div>
            </div>

            {/* Semi Dark */}
            <div className="mt-6 flex items-center justify-between border-b border-[#ebe9f1] pb-5">
              <div>
                <p className="text-[12px] font-semibold text-[#5d596c]">
                  Semi Dark
                </p>

                <p className="mt-1 text-[10px] text-[#a5a3ae]">
                  Dark sidebar with light content
                </p>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={settings.semiDark}
                aria-label="Toggle semi dark sidebar"
                onClick={() =>
                  onChange({ semiDark: !settings.semiDark })
                }
                className={`relative h-[22px] w-10 shrink-0 rounded-full transition-colors ${
                  settings.semiDark
                    ? "bg-[var(--apex-primary)]"
                    : "bg-[#dbd9e2]"
                }`}
              >
                <span
                  className={`absolute top-[3px] h-4 w-4 rounded-full bg-white shadow-sm transition-all ${
                    settings.semiDark ? "left-[21px]" : "left-[3px]"
                  }`}
                />
              </button>
            </div>
          </div>

          {/* LAYOUT */}
          <div className="mt-6">
            <div className="mb-4 inline-flex rounded bg-[#f1efff] px-2 py-1">
              <span className="text-[10px] font-bold text-[var(--apex-primary)]">
                LAYOUT
              </span>
            </div>

            {/* Vertical / Collapsed */}
            <SectionTitle>Sidebar Layout</SectionTitle>

            <div className="grid grid-cols-2 gap-3">
              <ChoiceButton
                title="Vertical"
                description="Full sidebar"
                icon={PanelLeft}
                active={!settings.sidebarCollapsed}
                onClick={() => onChange({ sidebarCollapsed: false })}
              />

              <ChoiceButton
                title="Collapsed"
                description="Icon navigation"
                icon={Minimize2}
                active={settings.sidebarCollapsed}
                onClick={() => onChange({ sidebarCollapsed: true })}
              />
            </div>

            {/* Content Width */}
            <div className="mt-6">
              <SectionTitle>Content</SectionTitle>

              <div className="grid grid-cols-2 gap-3">
                <ChoiceButton
                  title="Compact"
                  description="Centered content"
                  icon={Minimize2}
                  active={settings.contentWidth === "compact"}
                  onClick={() => onChange({ contentWidth: "compact" })}
                />

                <ChoiceButton
                  title="Wide"
                  description="Full available width"
                  icon={Maximize2}
                  active={settings.contentWidth === "wide"}
                  onClick={() => onChange({ contentWidth: "wide" })}
                />
              </div>
            </div>

            {/* Direction */}
            <div className="mt-6">
              <SectionTitle>Direction</SectionTitle>

              <div className="grid grid-cols-2 gap-3">
                <ChoiceButton
                  title="Left to Right"
                  description="English"
                  icon={Globe}
                  active={settings.direction === "ltr"}
                  onClick={() => onChange({ direction: "ltr" })}
                />

                <ChoiceButton
                  title="Right to Left"
                  description="Arabic / Persian"
                  icon={Globe}
                  active={settings.direction === "rtl"}
                  onClick={() => onChange({ direction: "rtl" })}
                />
              </div>
            </div>

            {/* Interface Scale */}
            <div className="mt-6">
              <div className="flex items-center justify-between">
                <SectionTitle>Interface Scale</SectionTitle>

                <span className="mb-3 rounded bg-[#f1efff] px-2 py-1 text-[10px] font-bold text-[var(--apex-primary)]">
                  {settings.textScale}%
                </span>
              </div>

              <input
                type="range"
                min="90"
                max="110"
                step="5"
                value={settings.textScale}
                onChange={(event) =>
                  onChange({ textScale: Number(event.target.value) })
                }
                aria-label="Interface scale"
                className="w-full cursor-pointer accent-[#7367f0]"
              />

              <div className="mt-1 flex justify-between text-[10px] text-[#a5a3ae]">
                <span>Smaller</span>
                <span>Default</span>
                <span>Larger</span>
              </div>
            </div>

            <div className="mt-6 rounded-lg border border-[#f0eef5] bg-[#faf9fd] p-3">
              <p className="text-[11px] font-semibold text-[var(--apex-primary)]">
                Settings are saved automatically.
              </p>

              <p className="mt-1 text-[10px] leading-5 text-[#a5a3ae]">
                Your choices stay active when you navigate between dashboard pages.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="shrink-0 border-t border-[#ebe9f1] px-5 py-3">
          <p className="text-center text-[10px] text-[#a5a3ae]">
            APEX Dashboard · Theme Preferences
          </p>
        </div>
      </SheetContent>
    </Sheet>
  );
}