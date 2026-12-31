
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

import {
  FaLinkedin,
  FaInstagram,
  FaGithub,
  FaXTwitter,
  FaEnvelope,
} from "react-icons/fa6";

const SOCIAL_LINKS = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/zahrakh-dev",
    icon: FaLinkedin,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/zahrakh__dev/",
    icon: FaInstagram,
  },
  {
    name: "GitHub",
    href: "https://github.com/ZahraCodeSpace",
    icon: FaGithub,
  },
  {
    name: "Email",
    href: "mailto:Zahrakhanezad12@gmail.com",
    icon: FaEnvelope,
  },
];

const SKILLS = ["React", "Next.js", "JavaScript"];

export default function PortfolioFooter() {
  const [isOpen, setIsOpen] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleOutsideClick = (event) => {
      if (!profileRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  return (
    <div
      ref={profileRef}
      className="fixed bottom-5 right-5 z-[950] sm:bottom-6 sm:right-6"
    >
      {/* Floating Profile Avatar */}
      <button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        aria-label="Open Zahra Khanzad profile"
        aria-expanded={isOpen}
        className="group relative flex h-[96px] w-[96px] items-center justify-center rounded-full outline-none transition-transform duration-300 hover:scale-105 focus-visible:ring-4 focus-visible:ring-[#7367f0]/25"
      >
        {/* Decorative SVG Ring */}
        <svg
          viewBox="0 0 96 96"
          className={`absolute inset-0 h-full w-full transition-transform duration-700 ${
            isOpen ? "rotate-45" : "group-hover:rotate-12"
          }`}
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="zahra-profile-ring"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#b7adff" />
              <stop offset="50%" stopColor="#7367f0" />
              <stop offset="100%" stopColor="#a99cff" />
            </linearGradient>
          </defs>

          <circle
            cx="48"
            cy="48"
            r="45"
            fill="none"
            stroke="#e9e5ff"
            strokeWidth="1.5"
          />

          <circle
            cx="48"
            cy="48"
            r="45"
            fill="none"
            stroke="url(#zahra-profile-ring)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="205 78"
            transform="rotate(-95 48 48)"
          />

          <circle
            cx="48"
            cy="48"
            r="39"
            fill="none"
            stroke="#b7adff"
            strokeWidth="0.8"
            strokeDasharray="2 5"
          />
        </svg>

        {/* Profile Photo */}
        <span className="absolute inset-[8px] overflow-hidden rounded-full border-[3px] border-white bg-[#eeeaff] shadow-[0_5px_20px_rgba(115,103,240,0.22)]">
          <Image
            src="/images/InShot_20261022_191722025.jpg"
            alt="Zahra Khanzad"
            width={80}
            height={80}
            sizes="80px"
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
          />
        </span>

        {/* Status Dot */}
        <span className="absolute bottom-[8px] right-[8px] h-[14px] w-[14px] rounded-full border-[3px] border-white bg-[#28c76f] shadow-sm" />
      </button>

      {/* Compact Profile Card */}
      {isOpen && (
        <div className="absolute bottom-[calc(100%+10px)] right-0 w-[260px] max-w-[calc(100vw-32px)]">
          <div
            role="dialog"
            aria-label="About Zahra Khanzad"
            className="max-h-[min(65vh,420px)] overflow-y-auto rounded-2xl border border-[#eae7f2] bg-white shadow-[0_14px_38px_rgba(47,43,61,0.18)] animate-in fade-in slide-in-from-bottom-2 duration-200"
          >
            {/* Header */}
            <div className="relative overflow-hidden bg-gradient-to-br from-[#796df0] to-[#6255dc] px-3.5 py-3">
              <div className="pointer-events-none absolute -right-7 -top-8 h-24 w-24 rounded-full border-[15px] border-white/10" />

              <div className="relative flex items-start justify-between">
                <div>
                  <p className="text-[9px] font-bold tracking-[1.4px] text-white/75">
                    A LITTLE ABOUT ME
                  </p>

                  <h3 className="mt-1.5 text-[17px] font-extrabold text-white">
                    Zahra Khanzad
                  </h3>

                  <p className="mt-0.5 text-[10px] font-medium text-white/85">
                    Frontend Developer
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close profile"
                  className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/15 text-lg text-white transition-colors hover:bg-white/25"
                >
                  ×
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-3.5">
              <p className="text-[10.5px] leading-[1.75] text-[#777287]">
                Passionate about creating modern, responsive and
                user-friendly web experiences with React, Next.js
                and JavaScript.
              </p>

              {/* Technologies */}
              <div className="mt-3">
                <p className="mb-1.5 text-[9px] font-extrabold tracking-[1.2px] text-[#a5a3ae]">
                  TECHNOLOGIES
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {SKILLS.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-[#eae6ff] bg-[#f5f3ff] px-2.5 py-1 text-[9px] font-bold text-[#7367f0]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-3 border-t border-[#f0eef5] pt-2.5">
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-[9px] font-extrabold tracking-[1.2px] text-[#a5a3ae]">
                    FIND ME ONLINE
                  </p>

                  <span className="text-[9px] font-medium text-[#7367f0]">
                    Let's connect
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {SOCIAL_LINKS.map((social) => {
                    const Icon = social.icon;

                    return (
                      <a
                        key={social.name}
                        href={social.href}
                        target={
                          social.name === "Email" ? undefined : "_blank"
                        }
                        rel={
                          social.name === "Email"
                            ? undefined
                            : "noopener noreferrer"
                        }
                        aria-label={social.name}
                        title={social.name}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-[#efecf8] bg-[#faf9fd] text-[#7367f0] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7367f0] hover:bg-[#7367f0] hover:text-white"
                      >
                        <Icon className="h-[17px] w-[17px]" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
