
"use client";

import Image from "next/image";
import { ArrowUpRight, Code2, Sparkles, Mail } from "lucide-react";

const socialLinks = [
  {
    label: "GitHub",
    username: "ZahraCodeSpace",
    href: "https://github.com/ZahraCodeSpace",
    icon: "github",
  },
  {
    label: "LinkedIn",
    username: "zahrakh-dev",
    href: "https://www.linkedin.com/in/zahrakh-dev/",
    icon: "linkedin",
  },
  {
    label: "Instagram",
    username: "@zahrakh__dev",
    href: "https://www.instagram.com/zahrakh__dev",
    icon: "instagram",
  },
  {
    label: "Email",
    username: "Contact me",
    href: "mailto:Zahrakhanezad12@gmail.com",
    icon: "email",
  },
];

function SocialIcon({ type }) {
  const common = {
    width: 19,
    height: 19,
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": true,
  };

  const paths = {
    github:
      "M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.29-2.61 5.24-5.1 5.51.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z",
    linkedin:
      "M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.65H4.98V9.12h2.95v9.53ZM6.45 7.82a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.2 10.83H15.7V14c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.73H9.41V9.12h2.83v1.3h.04c.39-.74 1.36-1.52 2.8-1.52 2.99 0 3.57 1.97 3.57 4.53v5.22Z",
    instagram:
      "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.5-3.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z",
  };

  if (type === "email") {
    return <Mail className="h-[19px] w-[19px]" />;
  }

  return (
    <svg {...common}>
      <path d={paths[type]} />
    </svg>
  );
}

export default function PortfolioFooter() {
  return (
    <footer className="px-4 pb-4 pt-3 sm:px-6 lg:px-8">
      <div
        className="group relative mx-auto max-w-[1600px] overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl"
        style={{ perspective: "1200px" }}
      >
        {/* Ambient light */}
        <div
          className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full opacity-[0.08] blur-3xl transition-opacity duration-500 group-hover:opacity-20"
          style={{ background: "var(--apex-primary)" }}
        />

        <div
          className="pointer-events-none absolute -bottom-20 left-[30%] h-48 w-48 rounded-full opacity-[0.06] blur-3xl"
          style={{ background: "var(--apex-primary)" }}
        />

        {/* Main content */}
        <div className="relative grid items-center gap-5 p-5 sm:p-6 lg:grid-cols-[190px_minmax(0,1fr)] lg:gap-7 lg:p-7">
          {/* 3D Profile */}
          <div className="flex justify-center lg:justify-start">
            <div
              className="group/photo relative"
              style={{ perspective: "900px" }}
            >
              <div
                className="absolute -inset-3 rounded-3xl opacity-20 blur-xl transition-all duration-500 group-hover/photo:opacity-40"
                style={{ background: "var(--apex-primary)" }}
              />

              <div
                className="relative h-[145px] w-[145px] overflow-hidden rounded-2xl border-[3px] border-background shadow-lg transition-all duration-500 ease-out group-hover/photo:scale-[1.04] group-hover/photo:shadow-2xl sm:h-[165px] sm:w-[165px]"
                style={{
                  transformStyle: "preserve-3d",
                }}
              >
                <Image
                  src="/images/InShot_20261022_191722025.jpg"
                  alt="Zahra Khanzad"
                  fill
                  sizes="165px"
                  className="object-cover object-center transition-transform duration-700 group-hover/photo:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-tr from-black/20 via-transparent to-white/20 opacity-50 transition-opacity duration-500 group-hover/photo:opacity-80" />
              </div>

              <div
                className="absolute -bottom-3 -right-3 flex h-10 w-10 items-center justify-center rounded-xl border-2 border-background bg-card shadow-lg transition-all duration-500 group-hover/photo:-translate-y-1 group-hover/photo:rotate-12 group-hover/photo:scale-110"
                style={{
                  color: "var(--apex-primary)",
                }}
              >
                <Sparkles className="h-4 w-4 animate-pulse" />
              </div>

              <div
                className="absolute -left-2 -top-2 h-3 w-3 rounded-full opacity-80 transition-all duration-500 group-hover/photo:translate-x-1 group-hover/photo:-translate-y-1"
                style={{ background: "var(--apex-primary)" }}
              />
            </div>
          </div>

          {/* Introduction */}
          <div className="min-w-0 text-center lg:text-left">
            <div
              className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-[10px] font-bold uppercase tracking-[1.5px] transition-all duration-300 hover:scale-105"
              style={{ color: "var(--apex-primary)" }}
            >
              <Code2 className="h-3.5 w-3.5" />
              About the Developer
            </div>

            <h2 className="text-2xl font-extrabold tracking-tight text-foreground transition-transform duration-300 hover:translate-x-1 sm:text-3xl">
              Zahra Khanzad
            </h2>

            <p
              className="mt-1 text-sm font-bold sm:text-base"
              style={{ color: "var(--apex-primary)" }}
            >
              Frontend Developer
            </p>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-muted-foreground lg:mx-0">
              I’m Zahra, a frontend developer passionate about creating
              beautiful, responsive, and user-friendly web experiences.
              I love turning creative ideas into polished digital products
              through clean code and thoughtful design.
            </p>

            {/* Floating social cards */}
            <div className="mt-5 flex flex-wrap justify-center gap-2 lg:justify-start">
              {socialLinks.map((social, index) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={
                    social.href.startsWith("mailto:")
                      ? undefined
                      : "_blank"
                  }
                  rel="noreferrer"
                  aria-label={social.label}
                  className="group/social flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2 transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.04] hover:shadow-lg hover:border-[var(--apex-primary)]"
                  style={{
                    animationDelay: `${index * 100}ms`,
                  }}
                >
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-all duration-300 group-hover/social:rotate-[-8deg] group-hover/social:scale-110"
                    style={{
                      background:
                        "color-mix(in srgb, var(--apex-primary) 12%, transparent)",
                      color: "var(--apex-primary)",
                    }}
                  >
                    <SocialIcon type={social.icon} />
                  </span>

                  <span className="text-left">
                    <span className="block text-xs font-bold text-foreground">
                      {social.label}
                    </span>
                    <span className="mt-0.5 block text-[10px] text-muted-foreground">
                      {social.username}
                    </span>
                  </span>

                  <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground transition-all duration-300 group-hover/social:-translate-y-0.5 group-hover/social:translate-x-0.5 group-hover/social:text-[var(--apex-primary)]" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Footer bottom */}
        <div className="relative flex flex-col items-center justify-between gap-2 border-t border-border px-5 py-3 text-center sm:flex-row sm:px-7">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Zahra Khanzad. All rights reserved.
          </p>

          <p className="text-xs font-semibold text-foreground">
            Designed & Developed by Zahra
            <span
              className="ml-1 inline-block transition-transform duration-300 hover:scale-125 hover:rotate-12"
              style={{ color: "var(--apex-primary)" }}
            >
              ♥
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
