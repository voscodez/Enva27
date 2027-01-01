import type { FC } from "react";

/**
 * Scalloped Mughal / Art-Deco proscenium arch with vintage film reel emblem
 * and subtle four-point sparkles, echoing the ENVA '27 poster header motif.
 */
export const ProsceniumArch: FC<{ className?: string }> = ({
  className = "",
}) => (
  <svg
    viewBox="0 0 420 112"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <defs>
      <linearGradient id="enva27ArchGold" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#9d7335" stopOpacity="0.1" />
        <stop offset="22%" stopColor="#d7b06e" stopOpacity="0.82" />
        <stop offset="50%" stopColor="#f4dfb3" stopOpacity="0.98" />
        <stop offset="78%" stopColor="#d7b06e" stopOpacity="0.82" />
        <stop offset="100%" stopColor="#9d7335" stopOpacity="0.1" />
      </linearGradient>
      <linearGradient id="enva27ReelGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f7e7c2" />
        <stop offset="55%" stopColor="#d7b06e" />
        <stop offset="100%" stopColor="#9e7130" />
      </linearGradient>
    </defs>

    {/* Outer scalloped arch curve */}
    <path
      d="M12 104 C28 104 34 86 54 84 C68 62 94 56 116 62 C132 34 166 26 194 18 C202 15 206 10 210 6 C214 10 218 15 226 18 C254 26 288 34 304 62 C326 56 352 62 366 84 C386 86 392 104 408 104"
      stroke="url(#enva27ArchGold)"
      strokeWidth="2.2"
      strokeLinecap="round"
    />

    {/* Delicate inner echo hairline */}
    <path
      d="M34 102 C48 92 54 88 68 88 C82 70 104 64 122 70 C138 46 168 38 196 30 C203 28 207 24 210 20 C213 24 217 28 224 30 C252 38 282 46 298 70 C316 64 338 70 352 88 C366 88 372 92 386 102"
      stroke="url(#enva27ArchGold)"
      strokeWidth="0.9"
      strokeOpacity="0.5"
      strokeLinecap="round"
    />

    {/* Vintage cinema film reel nestled under arch apex */}
    <g transform="translate(210 68)">
      {/* Trailing film tail */}
      <path
        d="M21 15 C36 21 50 17 62 9 C52 21 38 27 16 21 Z"
        fill="url(#enva27ReelGold)"
        opacity="0.88"
      />
      {/* Reel body */}
      <circle
        cx="0"
        cy="0"
        r="24"
        fill="#1e0a08"
        stroke="url(#enva27ReelGold)"
        strokeWidth="2.8"
      />
      <circle
        cx="0"
        cy="0"
        r="19.5"
        stroke="#f3dfb8"
        strokeOpacity="0.35"
        strokeWidth="0.8"
      />
      {/* 5 reel cutout holes */}
      <circle cx="0" cy="-11.2" r="4.6" fill="url(#enva27ReelGold)" />
      <circle cx="10.6" cy="-3.5" r="4.6" fill="url(#enva27ReelGold)" />
      <circle cx="6.6" cy="9" r="4.6" fill="url(#enva27ReelGold)" />
      <circle cx="-6.6" cy="9" r="4.6" fill="url(#enva27ReelGold)" />
      <circle cx="-10.6" cy="-3.5" r="4.6" fill="url(#enva27ReelGold)" />
      {/* Hub */}
      <circle cx="0" cy="0" r="2.7" fill="#1e0a08" stroke="#f4dfb3" strokeWidth="1.2" />
    </g>

    {/* Four-point cinema sparkles */}
    <path
      className="enva27-twinkle"
      d="M158 55 L160 61 L166 63 L160 65 L158 71 L156 65 L150 63 L156 61 Z"
      fill="#f3dfb8"
    />
    <path
      className="enva27-twinkle"
      style={{ animationDelay: "1.4s" }}
      d="M274 52 L275.4 56.2 L279.6 57.6 L275.4 59 L274 63.2 L272.6 59 L268.4 57.6 L272.6 56.2 Z"
      fill="#f0d295"
    />
    <path
      className="enva27-twinkle"
      style={{ animationDelay: "2.6s" }}
      d="M114 82 L115.2 85.4 L118.6 86.6 L115.2 87.8 L114 91.2 L112.8 87.8 L109.4 86.6 L112.8 85.4 Z"
      fill="#e8c88c"
    />
  </svg>
);

/**
 * Delicate twin ivory jasmine blossoms echoing the floral accent beside the
 * ENVA '27 poster wordmark.
 */
export const JasmineFlourish: FC<{ className?: string }> = ({
  className = "",
}) => (
  <svg
    viewBox="0 0 92 70"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <defs>
      <radialGradient id="enva27Petal" cx="50%" cy="45%" r="55%">
        <stop offset="0%" stopColor="#fff4dc" />
        <stop offset="68%" stopColor="#e8d0a6" />
        <stop offset="100%" stopColor="#b99052" />
      </radialGradient>
    </defs>

    {/* Four-point glint above blossoms */}
    <path
      className="enva27-twinkle"
      d="M66 5 L68 12 L75 14 L68 16 L66 23 L64 16 L57 14 L64 12 Z"
      fill="#f6e3be"
    />

    {/* Left smaller blossom */}
    <g transform="translate(27 41) rotate(-14)">
      <ellipse cx="0" cy="-10" rx="5.5" ry="9.5" fill="url(#enva27Petal)" opacity="0.92" />
      <ellipse cx="0" cy="-10" rx="5.5" ry="9.5" transform="rotate(72)" fill="url(#enva27Petal)" opacity="0.9" />
      <ellipse cx="0" cy="-10" rx="5.5" ry="9.5" transform="rotate(144)" fill="url(#enva27Petal)" opacity="0.94" />
      <ellipse cx="0" cy="-10" rx="5.5" ry="9.5" transform="rotate(216)" fill="url(#enva27Petal)" opacity="0.88" />
      <ellipse cx="0" cy="-10" rx="5.5" ry="9.5" transform="rotate(288)" fill="url(#enva27Petal)" opacity="0.92" />
      <circle cx="0" cy="0" r="3.6" fill="#9c6c2d" />
      <circle cx="0" cy="0" r="1.7" fill="#f3d8a0" />
    </g>

    {/* Right primary blossom */}
    <g transform="translate(57 42) rotate(12)">
      <ellipse cx="0" cy="-11.5" rx="6.2" ry="11" fill="url(#enva27Petal)" />
      <ellipse cx="0" cy="-11.5" rx="6.2" ry="11" transform="rotate(72)" fill="url(#enva27Petal)" opacity="0.92" />
      <ellipse cx="0" cy="-11.5" rx="6.2" ry="11" transform="rotate(144)" fill="url(#enva27Petal)" opacity="0.95" />
      <ellipse cx="0" cy="-11.5" rx="6.2" ry="11" transform="rotate(216)" fill="url(#enva27Petal)" opacity="0.9" />
      <ellipse cx="0" cy="-11.5" rx="6.2" ry="11" transform="rotate(288)" fill="url(#enva27Petal)" opacity="0.94" />
      <circle cx="0" cy="0" r="4.1" fill="#8f5f24" />
      <circle cx="0" cy="0" r="1.9" fill="#f7e2b3" />
    </g>
  </svg>
);

/**
 * Curved tapered crimson-and-gold flourish sitting beneath the ENVA display title.
 */
export const TitleSwoosh: FC<{ className?: string }> = ({ className = "" }) => (
  <svg
    viewBox="0 0 320 26"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M8 21 C76 5 170 20 246 11 C274 8 296 4 312 3 C296 9 274 15 246 19 C170 27 78 13 8 21 Z"
      fill="#761918"
      opacity="0.9"
    />
    <path
      d="M6 19 C78 2 172 17 248 9 C276 6 297 2 314 1"
      stroke="#f0d295"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeOpacity="0.9"
    />
  </svg>
);

/**
 * Painted aged-parchment brushstroke SVG backdrop echoing the
 * "A Celebration of Cinema, Culture & Creativity" ribbon.
 */
export const BrushStrokeBackdrop: FC<{ className?: string }> = ({
  className = "",
}) => (
  <svg
    viewBox="0 0 460 72"
    preserveAspectRatio="none"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <defs>
      <linearGradient id="enva27ParchmentBrush" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#c4a170" />
        <stop offset="22%" stopColor="#e5cfab" />
        <stop offset="52%" stopColor="#eedbb8" />
        <stop offset="80%" stopColor="#dfc59a" />
        <stop offset="100%" stopColor="#b9935f" />
      </linearGradient>
    </defs>
    <path
      d="M14 21 L28 16 L6 27 L24 28 C108 17 216 14 328 12 L416 9 L446 12 L434 20 L454 22 L438 33 L449 46 L422 50 L432 56 L360 59 C252 62 146 61 48 64 L10 61 L22 51 L6 46 L19 36 L4 30 Z"
      fill="url(#enva27ParchmentBrush)"
    />
    <path
      d="M28 18 C142 15 268 12 414 11"
      stroke="#fff2d6"
      strokeOpacity="0.45"
      strokeWidth="1.2"
    />
    <path
      d="M36 58 C156 59 278 57 408 53"
      stroke="#6d4b24"
      strokeOpacity="0.28"
      strokeWidth="1.4"
    />
  </svg>
);

/**
 * Ornate marquee hairline divider with diamond centerpiece and subtle warm amber bulbs.
 */
export const MarqueeDivider: FC<{ className?: string; withBulbs?: boolean }> = ({
  className = "",
  withBulbs = true,
}) => (
  <div
    className={`flex items-center justify-center gap-3 sm:gap-4 w-full ${className}`}
    aria-hidden="true"
  >
    <div className="h-px flex-1 max-w-[260px] bg-gradient-to-r from-transparent via-[#c79a52]/45 to-[#e8c88c]/70" />
    {withBulbs && <span className="enva27-marquee-bulb opacity-80" />}
    <svg
      width="30"
      height="16"
      viewBox="0 0 30 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
    >
      <path
        d="M15 1 L19 8 L15 15 L11 8 Z"
        stroke="#f0d295"
        strokeWidth="1.2"
        fill="#6a1413"
      />
      <circle cx="15" cy="8" r="1.8" fill="#f6e3be" />
      <path d="M1 8 H8 M22 8 H29" stroke="#d7b06e" strokeWidth="1" strokeOpacity="0.7" />
    </svg>
    {withBulbs && <span className="enva27-marquee-bulb opacity-80" />}
    <div className="h-px flex-1 max-w-[260px] bg-gradient-to-l from-transparent via-[#c79a52]/45 to-[#e8c88c]/70" />
  </div>
);

/**
 * Subtle corner crimson-velvet drape accents echoing the curtains framing the
 * ENVA '27 poster without distracting from editorial copy.
 */
export const VelvetCurtainAccents: FC = () => (
  <div
    className="pointer-events-none absolute inset-x-0 top-0 h-56 sm:h-72 overflow-hidden"
    aria-hidden="true"
  >
    {/* Top-left velvet fold */}
    <svg
      viewBox="0 0 340 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute -left-8 -top-4 w-56 sm:w-80 lg:w-[26rem] opacity-75"
    >
      <defs>
        <linearGradient id="enva27CurtainL" x1="0%" y1="0%" x2="100%" y2="85%">
          <stop offset="0%" stopColor="#691414" />
          <stop offset="48%" stopColor="#3c0909" stopOpacity="0.78" />
          <stop offset="100%" stopColor="#1c0605" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0 0 H300 C230 22 178 46 132 96 C92 140 52 192 0 232 Z"
        fill="url(#enva27CurtainL)"
      />
      <path
        d="M0 0 C82 28 118 68 96 118 C78 158 40 188 0 208"
        stroke="#8d2420"
        strokeOpacity="0.32"
        strokeWidth="1.6"
      />
      <path
        d="M46 0 C114 22 162 56 146 98"
        stroke="#d7b06e"
        strokeOpacity="0.16"
        strokeWidth="1"
      />
    </svg>

    {/* Top-right velvet fold */}
    <svg
      viewBox="0 0 340 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute -right-8 -top-4 w-56 sm:w-80 lg:w-[26rem] opacity-65 scale-x-[-1]"
    >
      <defs>
        <linearGradient id="enva27CurtainR" x1="0%" y1="0%" x2="100%" y2="85%">
          <stop offset="0%" stopColor="#621313" />
          <stop offset="50%" stopColor="#380808" stopOpacity="0.74" />
          <stop offset="100%" stopColor="#1c0605" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0 0 H290 C220 24 166 52 124 98 C86 140 48 188 0 226 Z"
        fill="url(#enva27CurtainR)"
      />
      <path
        d="M0 0 C80 30 112 72 90 120"
        stroke="#8d2420"
        strokeOpacity="0.28"
        strokeWidth="1.5"
      />
      <path
        d="M42 0 C106 20 152 54 138 94"
        stroke="#d7b06e"
        strokeOpacity="0.14"
        strokeWidth="1"
      />
    </svg>
  </div>
);

/**
 * Vintage compact film-reel medallion used as a subtle crest above About Team.
 */
export const SmallReelCrest: FC<{ className?: string }> = ({
  className = "",
}) => (
  <svg
    viewBox="0 0 44 44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <circle cx="22" cy="22" r="18" fill="#1e0a08" stroke="#d7b06e" strokeWidth="1.6" />
    <circle cx="22" cy="22" r="14.5" stroke="#f0d295" strokeOpacity="0.32" strokeWidth="0.8" />
    <circle cx="22" cy="13.5" r="3.4" fill="#d7b06e" />
    <circle cx="30.1" cy="19.4" r="3.4" fill="#d7b06e" />
    <circle cx="27" cy="28.9" r="3.4" fill="#d7b06e" />
    <circle cx="17" cy="28.9" r="3.4" fill="#d7b06e" />
    <circle cx="13.9" cy="19.4" r="3.4" fill="#d7b06e" />
    <circle cx="22" cy="22" r="2" fill="#1e0a08" stroke="#f4dfb3" strokeWidth="1" />
  </svg>
);

/**
 * Thin antique-gold L-shaped corner accents for vintage playbill frames.
 */
export const FrameCorners: FC = () => (
  <>
    <span className="enva27-corner top-2.5 left-2.5 border-t border-l" aria-hidden="true" />
    <span className="enva27-corner top-2.5 right-2.5 border-t border-r" aria-hidden="true" />
    <span className="enva27-corner bottom-2.5 left-2.5 border-b border-l" aria-hidden="true" />
    <span className="enva27-corner bottom-2.5 right-2.5 border-b border-r" aria-hidden="true" />
  </>
);
