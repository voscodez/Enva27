"use client";

import type { FC, ReactNode } from "react";
import {
  BrushStrokeBackdrop,
  JasmineFlourish,
  ProsceniumArch,
  TitleSwoosh,
} from "./CinemaDecor";
import FilmStripCarousel from "./FilmStripCarousel";
import { useInView } from "./useInView";

interface FactItem {
  label: string;
  caption: string;
  icon: ReactNode;
}

/* Derived strictly from the existing About ENVA text — zero fabricated claims */
const FEST_FACTS: readonly FactItem[] = [
  {
    label: "2-Day Spectacle",
    caption: "Duration",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="4" width="18" height="17" rx="2" />
        <path d="M16 2v4M8 2v4M3 9h18" />
        <path d="M8 14h2M14 14h2" />
      </svg>
    ),
  },
  {
    label: "February",
    caption: "Annual Edition",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M4 7h16v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7z" />
        <path d="M4 7l2.5-4h13L20 7" />
        <path d="M9 3l2 4M15 3l2 4" />
      </svg>
    ),
  },
  {
    label: "Prakriti MSIT",
    caption: "Organised By",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 21V9" />
        <path d="M12 13C12 8 7.5 6 4 6c0 4.5 2.8 7.5 8 7z" />
        <path d="M12 11c0-4.5 4-6.5 8-6.5 0 4.5-2.8 7-8 6.5z" />
        <path d="M8 21h8" />
      </svg>
    ),
  },
  {
    label: "Students & Teachers",
    caption: "Senior–Junior Bond",
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="8" r="3" />
        <path d="M6 19c0-2.8 2.7-5 6-5s6 2.2 6 5" />
        <circle cx="5.5" cy="10" r="2" />
        <path d="M2 18.5c0-1.8 1.3-3.2 3.2-3.7" />
        <circle cx="18.5" cy="10" r="2" />
        <path d="M22 18.5c0-1.8-1.3-3.2-3.2-3.7" />
      </svg>
    ),
  },
];

const AboutEnva: FC = () => {
  const { ref: sectionRef, isVisible } = useInView<HTMLDivElement>(0.12);

  return (
    <div
      ref={sectionRef}
      className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-20"
    >
      {/* Main editorial showcase: Poster lockup + 35mm fest reel */}
      <div
        className="enva27-reveal grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 xl:gap-14 items-center"
        data-visible={isVisible}
      >
        {/* Left: Preserved About ENVA copy wrapped in the ENVA '27 cinema identity */}
        <div className="lg:col-span-5 flex flex-col items-center text-center">
          {/* Eyebrow */}
          <div className="flex items-center justify-center gap-2.5 sm:gap-3 w-full max-w-sm mb-2">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#d7b06e]/65" />
            <span className="enva27-font-classic text-[0.68rem] sm:text-xs tracking-[0.24em] uppercase text-[#e6d2ae] whitespace-nowrap">
              Prakriti MSIT
            </span>
            <span className="enva27-font-italic italic text-sm sm:text-base text-[#f0d295]/90 -ml-0.5 whitespace-nowrap">
              presents
            </span>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#d7b06e]/65" />
          </div>

          {/* Scalloped arch + film reel crest */}
          <ProsceniumArch className="w-[260px] sm:w-[320px] xl:w-[350px] -mb-3 sm:-mb-4" />

          {/* Monumental ENVA title with delicate blossoms */}
          <div className="relative inline-flex items-end justify-center pr-7 sm:pr-0">
            <h2 className="enva27-font-display enva27-poster-title font-extrabold tracking-[0.06em] text-[3.8rem] sm:text-[5rem] xl:text-[5.6rem] leading-[0.94] uppercase">
              ENVA
            </h2>
            <JasmineFlourish className="absolute -right-3 sm:-right-14 -bottom-1.5 sm:-bottom-2 w-12 sm:w-16 pointer-events-none" />
          </div>

          {/* Curved crimson/gold underline swoosh */}
          <TitleSwoosh className="w-48 sm:w-56 -mt-1 mb-5" />

          {/* Aged parchment brushstroke banner holding exact existing subtitle */}
          <div className="enva27-brush-banner -rotate-[1.2deg] px-8 sm:px-10 py-3 mb-7 max-w-full">
            <BrushStrokeBackdrop className="absolute inset-0 w-full h-full" />
            <h3 className="relative z-10 enva27-font-italic font-bold italic text-[1.35rem] sm:text-[1.72rem] leading-tight tracking-[0.01em] text-[#240f09]">
              The Annual College Fest
            </h3>
          </div>

          {/* Exact existing About ENVA paragraph */}
          <p className="enva27-font-body text-[0.98rem] sm:text-[1.06rem] leading-[1.82] text-[#efe0c6]/90 max-w-[46ch] text-left border-l-2 border-[#c79a52]/65 pl-5 py-1">
            ENVA, organised by Prakriti MSIT, is a fun-packed, frolicsome event
            which is a 2-day-long spectacle held in February. The fest not only
            sees involvement of students, but also teachers, showcasing wholesome
            senior-junior interaction.
          </p>
        </div>

        {/* Right: Redesigned 35mm celluloid film-strip carousel */}
        <div className="lg:col-span-7 w-full">
          <FilmStripCarousel />
        </div>
      </div>

      {/* Bottom hairline highlight strip echoing the reference's bottom bar */}
      <div
        className="enva27-reveal mt-14 sm:mt-16 lg:mt-20 border-y border-[#dfc28d]/22 bg-[#160705]/45 backdrop-blur-[2px]"
        data-visible={isVisible}
        style={{ transitionDelay: "140ms" }}
      >
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {FEST_FACTS.map((fact, idx) => (
            <div
              key={fact.label}
              className={`flex flex-col items-center justify-center text-center px-3 sm:px-4 py-5 sm:py-6 gap-2 border-[#dfc28d]/18 ${
                idx === 1 ? "border-l" : ""
              } ${idx === 2 ? "border-t lg:border-t-0 lg:border-l" : ""} ${
                idx === 3 ? "border-t border-l lg:border-t-0" : ""
              }`}
            >
              <span className="text-[#f0d295]/90">{fact.icon}</span>
              <span className="enva27-font-classic text-xs sm:text-[0.8rem] tracking-[0.14em] uppercase text-[#f3dfb8]">
                {fact.label}
              </span>
              <span className="enva27-font-italic italic text-sm text-[#d7b06e]/80">
                {fact.caption}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutEnva;
