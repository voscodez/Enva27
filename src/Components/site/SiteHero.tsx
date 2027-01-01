"use client";

import type { FC } from "react";
import "./entryHero.css";

/* Subtle inline SVG displacement filter giving vector ornaments hand-inked irregularity */
const VintagePrintFilters: FC = () => (
  <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
    <defs>
      <filter id="envaHandInk" x="-6%" y="-6%" width="112%" height="112%">
        <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" seed="11" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.4" xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <filter id="envaRoughBrush" x="-8%" y="-16%" width="116%" height="132%">
        <feTurbulence type="fractalNoise" baseFrequency="0.065 0.35" numOctaves="4" seed="5" result="bNoise" />
        <feDisplacementMap in="SourceGraphic" in2="bNoise" scale="4.8" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </defs>
  </svg>
);

/* Hand-inked scalloped Mughal arch + matte vintage film reel */
const EntryMughalArch: FC<{ className?: string }> = ({ className = "" }) => (
  <svg
    viewBox="0 0 500 132"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
    style={{ filter: "url(#envaHandInk)" }}
  >
    <defs>
      <linearGradient id="entryArchTan" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#8c6434" stopOpacity="0.1" />
        <stop offset="18%" stopColor="#cfa769" stopOpacity="0.82" />
        <stop offset="50%" stopColor="#e8cd9a" stopOpacity="0.96" />
        <stop offset="82%" stopColor="#cfa769" stopOpacity="0.82" />
        <stop offset="100%" stopColor="#8c6434" stopOpacity="0.1" />
      </linearGradient>
    </defs>

    {/* Hand-inked tapered outer arch */}
    <path
      d="M12 126 C24 110 35 95 58 93 C74 67 104 57 134 65 C154 35 196 25 230 16 C240 13 245 7 250 2 C255 7 260 13 270 16 C304 25 346 35 366 65 C396 57 426 67 442 93 C465 95 476 110 488 126"
      stroke="url(#entryArchTan)"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <path
      d="M42 122 C54 108 64 101 80 100 C95 79 122 71 146 77 C166 51 200 41 232 33 C241 30 246 25 250 20 C254 25 259 30 268 33 C300 41 334 51 354 77 C378 71 405 79 420 100 C436 101 446 108 458 122"
      stroke="url(#entryArchTan)"
      strokeWidth="1.2"
      strokeOpacity="0.46"
      strokeLinecap="round"
    />

    {/* Matte aged film reel crest */}
    <g transform="translate(242 82) rotate(-6)">
      <path
        d="M23 14 C42 22 64 16 82 5 C66 22 44 30 17 22 Z"
        fill="#dfc08c"
        opacity="0.9"
      />
      <circle cx="0" cy="0" r="27" fill="#230e0a" stroke="#dfc08c" strokeWidth="3.2" />
      <circle cx="0" cy="0" r="21.5" stroke="#c89e60" strokeOpacity="0.4" strokeWidth="0.9" />
      <circle cx="0" cy="-12.5" r="5.1" fill="#dfc08c" />
      <circle cx="11.9" cy="-3.9" r="5.1" fill="#dfc08c" />
      <circle cx="7.4" cy="10.1" r="5.1" fill="#dfc08c" />
      <circle cx="-7.4" cy="10.1" r="5.1" fill="#dfc08c" />
      <circle cx="-11.9" cy="-3.9" r="5.1" fill="#dfc08c" />
      <circle cx="0" cy="0" r="3" fill="#230e0a" stroke="#e8cd9a" strokeWidth="1.2" />
    </g>

    {/* Muted vintage star glints */}
    <path
      className="enva-entry-sparkle"
      d="M178 65 L180.5 73 L188.5 75.5 L180.5 78 L178 86 L175.5 78 L167.5 75.5 L175.5 73 Z"
      fill="#e8cd9a"
    />
    <path
      className="enva-entry-sparkle"
      style={{ animationDelay: "1.6s" }}
      d="M322 57 L324 63 L330 65 L324 67 L322 73 L320 67 L314 65 L320 63 Z"
      fill="#dfc08c"
    />
  </svg>
);

/* Ornamental vintage curled tail entering from left of 'E' */
const EntryLeftSwash: FC<{ className?: string }> = ({ className = "" }) => (
  <svg
    viewBox="0 0 60 66"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
    style={{ filter: "url(#envaHandInk)" }}
  >
    <path
      d="M54 14 C36 6 12 14 10 34 C8 50 22 58 34 52 C42 48 44 38 36 34 C29 30 22 36 24 43"
      stroke="#661915"
      strokeWidth="9.5"
      strokeLinecap="round"
      transform="translate(-3 4)"
    />
    <path
      d="M54 14 C36 6 12 14 10 34 C8 50 22 58 34 52 C42 48 44 38 36 34 C29 30 22 36 24 43"
      stroke="#dfc28e"
      strokeWidth="7.8"
      strokeLinecap="round"
    />
  </svg>
);

/* Hand-painted curved oxblood & tan flourish under ENVA */
const EntryTitleFlourish: FC<{ className?: string }> = ({ className = "" }) => (
  <svg
    viewBox="0 0 400 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
    style={{ filter: "url(#envaHandInk)" }}
  >
    <path
      d="M10 34 C108 5 222 29 318 14 C346 10 370 5 388 3 C368 13 342 21 314 25 C216 39 104 18 10 34 Z"
      fill="#661915"
    />
    <path
      d="M8 29 C110 2 224 24 320 10 C348 6 372 2 390 0"
      stroke="#e2c693"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
  </svg>
);

/* Weathered antique ivory jasmine blossoms (softer matte botanical print feel) */
const EntryJasmineAccent: FC<{ className?: string }> = ({ className = "" }) => (
  <svg
    viewBox="0 0 116 90"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
    style={{ filter: "url(#envaHandInk)" }}
  >
    <defs>
      <radialGradient id="entryAgedPetal" cx="50%" cy="44%" r="58%">
        <stop offset="0%" stopColor="#efe0be" />
        <stop offset="65%" stopColor="#d4b98d" />
        <stop offset="100%" stopColor="#9c7a49" />
      </radialGradient>
    </defs>

    <path
      className="enva-entry-sparkle"
      style={{ animationDelay: "0.9s" }}
      d="M78 4 L81 14.5 L91.5 17.5 L81 20.5 L78 31 L75 20.5 L64.5 17.5 L75 14.5 Z"
      fill="#e8d0a3"
    />

    <g transform="translate(33 55) rotate(-14)">
      <ellipse cx="0" cy="-12.5" rx="6.8" ry="11.8" fill="url(#entryAgedPetal)" />
      <ellipse cx="0" cy="-12.5" rx="6.8" ry="11.8" transform="rotate(72)" fill="url(#entryAgedPetal)" opacity="0.9" />
      <ellipse cx="0" cy="-12.5" rx="6.8" ry="11.8" transform="rotate(144)" fill="url(#entryAgedPetal)" opacity="0.95" />
      <ellipse cx="0" cy="-12.5" rx="6.8" ry="11.8" transform="rotate(216)" fill="url(#entryAgedPetal)" opacity="0.88" />
      <ellipse cx="0" cy="-12.5" rx="6.8" ry="11.8" transform="rotate(288)" fill="url(#entryAgedPetal)" opacity="0.92" />
      <circle cx="0" cy="0" r="4.6" fill="#7a5425" />
      <circle cx="0" cy="0" r="2.2" fill="#e6cf9f" />
    </g>

    <g transform="translate(74 52) rotate(12)">
      <ellipse cx="0" cy="-14.5" rx="7.6" ry="13.5" fill="url(#entryAgedPetal)" />
      <ellipse cx="0" cy="-14.5" rx="7.6" ry="13.5" transform="rotate(72)" fill="url(#entryAgedPetal)" opacity="0.92" />
      <ellipse cx="0" cy="-14.5" rx="7.6" ry="13.5" transform="rotate(144)" fill="url(#entryAgedPetal)" opacity="0.96" />
      <ellipse cx="0" cy="-14.5" rx="7.6" ry="13.5" transform="rotate(216)" fill="url(#entryAgedPetal)" opacity="0.9" />
      <ellipse cx="0" cy="-14.5" rx="7.6" ry="13.5" transform="rotate(288)" fill="url(#entryAgedPetal)" opacity="0.94" />
      <circle cx="0" cy="0" r="5" fill="#6f4a1f" />
      <circle cx="0" cy="0" r="2.4" fill="#ead4a7" />
    </g>
  </svg>
);

/* Multi-bristle dry-brush aged parchment banner matching reference ribbon */
const EntryParchmentRibbon: FC<{ className?: string }> = ({
  className = "",
}) => (
  <svg
    viewBox="0 0 560 116"
    preserveAspectRatio="none"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
    style={{ filter: "url(#envaRoughBrush)" }}
  >
    <defs>
      <linearGradient id="entryDryBrush" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#a7865a" />
        <stop offset="16%" stopColor="#cbb085" />
        <stop offset="48%" stopColor="#dcc49b" />
        <stop offset="82%" stopColor="#c4a678" />
        <stop offset="100%" stopColor="#9c7a4d" />
      </linearGradient>
    </defs>

    {/* Base ragged dry-brush paint mass */}
    <path
      d="M28 24 L8 29 L42 32 L14 40 L36 44 L4 52 L32 58 L10 66 L38 72 L16 80 L48 86 L24 94 L82 98 C210 100 356 97 482 90 L534 86 L512 78 L548 70 L522 60 L554 50 L518 42 L546 32 L506 24 L536 16 L464 14 C332 14 176 18 28 24 Z"
      fill="url(#entryDryBrush)"
    />

    {/* Horizontal bristle streak marks */}
    <path d="M58 26 C188 22 332 18 486 18" stroke="#6f502a" strokeOpacity="0.28" strokeWidth="2.4" />
    <path d="M36 44 C180 38 352 34 516 32" stroke="#f3e3c2" strokeOpacity="0.26" strokeWidth="3" />
    <path d="M72 64 C214 58 378 52 508 48" stroke="#5e4120" strokeOpacity="0.18" strokeWidth="1.8" />
    <path d="M44 84 C194 82 356 76 492 70" stroke="#4f3518" strokeOpacity="0.28" strokeWidth="2.2" />

    {/* Worn edge specks */}
    <g fill="#614422" opacity="0.26">
      <circle cx="96" cy="34" r="1.4" />
      <circle cx="212" cy="24" r="1.1" />
      <circle cx="388" cy="30" r="1.5" />
      <circle cx="468" cy="64" r="1.2" />
      <circle cx="144" cy="82" r="1.3" />
      <circle cx="322" cy="86" r="1.0" />
    </g>
  </svg>
);

const SiteHero: FC = () => {
  const scrollTo = (targetId: string) => {
    document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="enva-entry-stage relative min-h-[100svh] w-full flex flex-col justify-between pt-[72px] md:pt-[78px]">
      <VintagePrintFilters />

      {/* ===================================================================
          LEFT: Vintage 1950s 35mm Cinema Projector & Filmstrip Collage
          =================================================================== */}
      <div
        className="pointer-events-none absolute left-0 bottom-0 z-[2] h-[72%] sm:h-[86%] lg:h-[94%] aspect-[3/4] max-w-[56vw] sm:max-w-[46vw] lg:max-w-[40vw] opacity-32 sm:opacity-56 lg:opacity-92"
        aria-hidden="true"
      >
        <img
          src="/Hero/hero-projector-collage.jpg"
          alt=""
          loading="eager"
          decoding="async"
          className="enva-entry-actress-mask enva-entry-actress-photo w-full h-full object-cover object-left-top select-none"
        />
      </div>

      {/* ===================================================================
          RIGHT: Vintage Illuminated Cinema Theatre Facade + ENVA Marquee
          =================================================================== */}
      <div
        className="pointer-events-none absolute right-0 bottom-0 z-[2] h-[74%] sm:h-[86%] lg:h-[94%] aspect-[3/4] max-w-[60vw] sm:max-w-[48vw] lg:max-w-[42vw] opacity-30 sm:opacity-54 lg:opacity-92"
        aria-hidden="true"
      >
        <div className="enva-entry-facade-mask relative w-full h-full">
          <img
            src="/Hero/hero-cinema-facade.jpg"
            alt=""
            loading="eager"
            decoding="async"
            className="enva-entry-facade-photo w-full h-full object-cover object-right-bottom select-none"
          />

          <div
            className="absolute flex flex-col items-center justify-evenly py-1.5 select-none"
            style={{
              left: "71.9%",
              top: "16.5%",
              width: "6.7%",
              height: "29%",
            }}
          >
            {["E", "N", "V", "A"].map((letter) => (
              <span
                key={letter}
                className="enva-entry-marquee-letter font-bold leading-none text-[clamp(0.6rem,1.45vw,1.32rem)]"
              >
                {letter}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Soft brown-espresso radial scrim blending collage into center poster stock */}
      <div
        className="pointer-events-none absolute inset-0 z-[3] bg-[radial-gradient(ellipse_48%_60%_at_50%_46%,rgba(34,14,10,0.72)_0%,rgba(26,11,8,0.44)_54%,transparent_88%)]"
        aria-hidden="true"
      />

      {/* Top-Left Aged Crimson Velvet Swag */}
      <div
        className="pointer-events-none absolute -left-2 -top-1 z-[5] w-[52vw] max-w-[460px] sm:w-[40vw] lg:w-[32vw] aspect-[16/9] mix-blend-lighten opacity-90"
        aria-hidden="true"
      >
        <img
          src="/Hero/hero-curtain-topleft.jpg"
          alt=""
          loading="eager"
          decoding="async"
          className="enva-entry-curtain-photo w-full h-full object-cover object-left-top select-none"
        />
      </div>

      {/* ===================================================================
          CENTERPIECE: Hand-printed ENVA Poster Lockup
          =================================================================== */}
      <div className="relative z-[20] flex-1 flex flex-col items-center justify-center text-center px-5 sm:px-8 pt-6 sm:pt-8 pb-16 sm:pb-20 lg:pb-24 enva-entry-rise">
        <EntryMughalArch className="w-[290px] sm:w-[405px] lg:w-[475px] xl:w-[515px] -mb-4 sm:-mb-6 lg:-mb-7" />

        {/* Monumental slightly tilted ENVA title with matte weathered parchment ink & left swash */}
        <div className="enva-entry-wordmark-wrap relative inline-flex items-end justify-center pr-6 sm:pr-0 pl-5 sm:pl-9">
          <EntryLeftSwash className="hidden sm:block absolute left-0 top-[14%] w-10 lg:w-12 pointer-events-none" />
          <h1 className="enva-entry-wordmark font-black uppercase leading-[0.86] tracking-[0.04em] text-[4.5rem] sm:text-[6.2rem] lg:text-[7.2rem] xl:text-[8.1rem] select-none">
            ENVA
          </h1>
          <EntryJasmineAccent className="absolute -right-2 sm:-right-12 lg:-right-16 -bottom-2 sm:-bottom-3 w-14 sm:w-20 lg:w-24 pointer-events-none" />
        </div>

        <EntryTitleFlourish className="w-60 sm:w-76 lg:w-88 -mt-1.5 sm:-mt-2 mb-2.5 sm:mb-3" />

        {/* Muted warm ivory uppercase subtitle */}
        <p className="enva-entry-classic text-[0.72rem] sm:text-[0.92rem] lg:text-[1.04rem] uppercase tracking-[0.34em] sm:tracking-[0.4em] text-[#e4cfa8] drop-shadow-[0_2px_6px_rgba(12,4,3,0.85)] mb-4 sm:mb-5">
          The Society Fest
        </p>

        {/* Steeply tilted dry-brush parchment tagline ribbon */}
        <div className="enva-entry-ribbon relative inline-flex items-center justify-center -rotate-[4.2deg] px-9 sm:px-14 lg:px-16 py-4 sm:py-5 mb-6 sm:mb-7 max-w-[92vw]">
          <EntryParchmentRibbon className="absolute inset-0 w-full h-full" />
          <p className="relative z-10 enva-entry-script italic font-bold text-[1.22rem] sm:text-[1.6rem] lg:text-[1.82rem] leading-[1.15] text-[#1f0e08] text-center">
            A Celebration of
            <br />
            Cinema, Culture &amp; Creativity
          </p>
        </div>

        {/* Matte oxblood enamel vintage ticket CTA */}
        <button
          type="button"
          onClick={() => scrollTo("events")}
          className="enva-entry-ticket-cta px-9 sm:px-12 py-3.5 sm:py-4 rounded-[2px] enva-entry-serif font-semibold text-[1rem] sm:text-[1.18rem] tracking-[0.04em] inline-flex items-center gap-3 cursor-pointer"
        >
          <span className="relative z-10">Register Now</span>
          <span aria-hidden="true" className="relative z-10 text-[1.1em] leading-none">
            &rarr;
          </span>
        </button>
      </div>

      {/* Bottom Aged Crimson Velvet Drapes */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[15] h-[24%] sm:h-[32%] lg:h-[38%] min-h-[150px] max-h-[420px] mix-blend-lighten opacity-90"
        aria-hidden="true"
      >
        <img
          src="/Hero/hero-curtains-bottom.jpg"
          alt=""
          loading="eager"
          decoding="async"
          className="enva-entry-curtain-photo w-full h-full object-cover object-bottom select-none"
        />
      </div>

      {/* Full-poster continuous print distress layers — sitting OVER photos, curtains, AND ink */}
      <div className="enva-entry-mottle z-[21]" aria-hidden="true" />
      <div className="enva-entry-grain z-[22]" aria-hidden="true" />
      <div className="enva-entry-distress z-[23]" aria-hidden="true" />
      <div className="enva-entry-scuffs z-[23]" aria-hidden="true" />
      <div className="enva-entry-vignette z-[24]" aria-hidden="true" />

      {/* Bottom #080808 seam blend into locked untouched About section */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-14 z-[24] bg-gradient-to-t from-[#080808] via-[#080808]/40 to-transparent"
        aria-hidden="true"
      />
    </div>
  );
};

export default SiteHero;
