import type { FC } from "react";

/**
 * Minimal antique-gold botanical emblem for Prakriti MSIT branding in Navbar & Footer.
 */
export const SitePrakritiEmblem: FC<{ className?: string }> = ({
  className = "",
}) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M18 31V14"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
    />
    <path
      d="M18 21C18 14 12.2 10.6 7 10.6C7 17 11.4 21 18 21Z"
      fill="currentColor"
      fillOpacity="0.88"
    />
    <path
      d="M18 19.5C18 12.5 23.6 9 29 9C29 15.6 24.6 19.5 18 19.5Z"
      fill="currentColor"
      fillOpacity="0.82"
    />
    <path
      d="M18 14C15.5 9.8 15.5 6.4 18 4C20.5 6.4 20.5 9.8 18 14Z"
      fill="currentColor"
    />
    <path
      d="M11 31H25"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M12.5 27.2C15.2 28.4 20.8 28.4 23.5 27.2"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeOpacity="0.7"
    />
  </svg>
);

/**
 * Grand scalloped Mughal / Art-Deco proscenium arch with apex vintage film reel.
 */
export const SiteProsceniumArch: FC<{ className?: string }> = ({
  className = "",
}) => (
  <svg
    viewBox="0 0 460 116"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <defs>
      <linearGradient id="siteArchGold" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#9d7335" stopOpacity="0.08" />
        <stop offset="22%" stopColor="#d7b06e" stopOpacity="0.82" />
        <stop offset="50%" stopColor="#f6e3be" stopOpacity="1" />
        <stop offset="78%" stopColor="#d7b06e" stopOpacity="0.82" />
        <stop offset="100%" stopColor="#9d7335" stopOpacity="0.08" />
      </linearGradient>
      <linearGradient id="siteReelGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f9ebd0" />
        <stop offset="55%" stopColor="#d7b06e" />
        <stop offset="100%" stopColor="#9e7130" />
      </linearGradient>
    </defs>

    <path
      d="M10 108 C30 108 38 88 60 86 C76 62 104 54 128 62 C146 34 182 26 212 18 C221 15 226 9 230 5 C234 9 239 15 248 18 C278 26 314 34 332 62 C356 54 384 62 400 86 C422 88 430 108 450 108"
      stroke="url(#siteArchGold)"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <path
      d="M36 106 C52 94 60 90 76 90 C90 70 114 64 134 70 C152 46 184 38 214 30 C222 28 226 23 230 19 C234 23 238 28 246 30 C276 38 308 46 326 70 C346 64 370 70 384 90 C400 90 408 94 424 106"
      stroke="url(#siteArchGold)"
      strokeWidth="1"
      strokeOpacity="0.48"
      strokeLinecap="round"
    />

    <g transform="translate(230 70)">
      <path
        d="M22 15 C38 22 54 18 68 9 C56 22 40 28 17 22 Z"
        fill="url(#siteReelGold)"
        opacity="0.9"
      />
      <circle
        cx="0"
        cy="0"
        r="25"
        fill="#1e0a08"
        stroke="url(#siteReelGold)"
        strokeWidth="2.8"
      />
      <circle
        cx="0"
        cy="0"
        r="20.2"
        stroke="#f3dfb8"
        strokeOpacity="0.35"
        strokeWidth="0.9"
      />
      <circle cx="0" cy="-11.6" r="4.8" fill="url(#siteReelGold)" />
      <circle cx="11" cy="-3.6" r="4.8" fill="url(#siteReelGold)" />
      <circle cx="6.8" cy="9.4" r="4.8" fill="url(#siteReelGold)" />
      <circle cx="-6.8" cy="9.4" r="4.8" fill="url(#siteReelGold)" />
      <circle cx="-11" cy="-3.6" r="4.8" fill="url(#siteReelGold)" />
      <circle cx="0" cy="0" r="2.8" fill="#1e0a08" stroke="#f6e3be" strokeWidth="1.2" />
    </g>

    <path
      className="enva-site-twinkle"
      d="M174 56 L176 62 L182 64 L176 66 L174 72 L172 66 L166 64 L172 62 Z"
      fill="#f3dfb8"
    />
    <path
      className="enva-site-twinkle"
      style={{ animationDelay: "1.3s" }}
      d="M298 54 L299.6 58.6 L304.2 60.2 L299.6 61.8 L298 66.4 L296.4 61.8 L291.8 60.2 L296.4 58.6 Z"
      fill="#f0d295"
    />
    <path
      className="enva-site-twinkle"
      style={{ animationDelay: "2.4s" }}
      d="M126 84 L127.4 87.8 L131.2 89.2 L127.4 90.6 L126 94.4 L124.6 90.6 L120.8 89.2 L124.6 87.8 Z"
      fill="#e8c88c"
    />
  </svg>
);

/**
 * Twin ivory jasmine blossoms matching the ENVA '27 poster motif.
 */
export const SiteJasmineFlourish: FC<{ className?: string }> = ({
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
      <radialGradient id="sitePetal" cx="50%" cy="45%" r="55%">
        <stop offset="0%" stopColor="#fff4dc" />
        <stop offset="68%" stopColor="#e8d0a6" />
        <stop offset="100%" stopColor="#b99052" />
      </radialGradient>
    </defs>

    <path
      className="enva-site-twinkle"
      d="M66 5 L68 12 L75 14 L68 16 L66 23 L64 16 L57 14 L64 12 Z"
      fill="#f6e3be"
    />

    <g transform="translate(27 41) rotate(-14)">
      <ellipse cx="0" cy="-10" rx="5.5" ry="9.5" fill="url(#sitePetal)" opacity="0.92" />
      <ellipse cx="0" cy="-10" rx="5.5" ry="9.5" transform="rotate(72)" fill="url(#sitePetal)" opacity="0.9" />
      <ellipse cx="0" cy="-10" rx="5.5" ry="9.5" transform="rotate(144)" fill="url(#sitePetal)" opacity="0.94" />
      <ellipse cx="0" cy="-10" rx="5.5" ry="9.5" transform="rotate(216)" fill="url(#sitePetal)" opacity="0.88" />
      <ellipse cx="0" cy="-10" rx="5.5" ry="9.5" transform="rotate(288)" fill="url(#sitePetal)" opacity="0.92" />
      <circle cx="0" cy="0" r="3.6" fill="#9c6c2d" />
      <circle cx="0" cy="0" r="1.7" fill="#f3d8a0" />
    </g>

    <g transform="translate(57 42) rotate(12)">
      <ellipse cx="0" cy="-11.5" rx="6.2" ry="11" fill="url(#sitePetal)" />
      <ellipse cx="0" cy="-11.5" rx="6.2" ry="11" transform="rotate(72)" fill="url(#sitePetal)" opacity="0.92" />
      <ellipse cx="0" cy="-11.5" rx="6.2" ry="11" transform="rotate(144)" fill="url(#sitePetal)" opacity="0.95" />
      <ellipse cx="0" cy="-11.5" rx="6.2" ry="11" transform="rotate(216)" fill="url(#sitePetal)" opacity="0.9" />
      <ellipse cx="0" cy="-11.5" rx="6.2" ry="11" transform="rotate(288)" fill="url(#sitePetal)" opacity="0.94" />
      <circle cx="0" cy="0" r="4.1" fill="#8f5f24" />
      <circle cx="0" cy="0" r="1.9" fill="#f7e2b3" />
    </g>
  </svg>
);

/**
 * Curved tapered crimson-and-gold flourish beneath poster display titles.
 */
export const SiteTitleSwoosh: FC<{ className?: string }> = ({
  className = "",
}) => (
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
      opacity="0.92"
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
 * Aged parchment brushstroke SVG backdrop matching the About section ribbon.
 */
export const SiteBrushBackdrop: FC<{ className?: string }> = ({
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
      <linearGradient id="siteParchmentBrush" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#c4a170" />
        <stop offset="22%" stopColor="#e5cfab" />
        <stop offset="52%" stopColor="#eedbb8" />
        <stop offset="80%" stopColor="#dfc59a" />
        <stop offset="100%" stopColor="#b9935f" />
      </linearGradient>
    </defs>
    <path
      d="M14 21 L28 16 L6 27 L24 28 C108 17 216 14 328 12 L416 9 L446 12 L434 20 L454 22 L438 33 L449 46 L422 50 L432 56 L360 59 C252 62 146 61 48 64 L10 61 L22 51 L6 46 L19 36 L4 30 Z"
      fill="url(#siteParchmentBrush)"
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
 * Ornate marquee hairline divider with glowing bulbs and diamond centerpiece.
 */
export const SiteMarqueeDivider: FC<{
  className?: string;
  withBulbs?: boolean;
}> = ({ className = "", withBulbs = true }) => (
  <div
    className={`flex items-center justify-center gap-3 sm:gap-4 w-full ${className}`}
    aria-hidden="true"
  >
    <div className="h-px flex-1 max-w-[280px] bg-gradient-to-r from-transparent via-[#c79a52]/45 to-[#e8c88c]/70" />
    {withBulbs && <span className="enva-site-marquee-bulb opacity-85" />}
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
      <path
        d="M1 8 H8 M22 8 H29"
        stroke="#d7b06e"
        strokeWidth="1"
        strokeOpacity="0.7"
      />
    </svg>
    {withBulbs && <span className="enva-site-marquee-bulb opacity-85" />}
    <div className="h-px flex-1 max-w-[280px] bg-gradient-to-l from-transparent via-[#c79a52]/45 to-[#e8c88c]/70" />
  </div>
);

/**
 * Compact vintage film reel medallion used above section headers.
 */
export const SiteReelCrest: FC<{ className?: string }> = ({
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
export const SiteFrameCorners: FC = () => (
  <>
    <span className="enva-site-corner top-2.5 left-2.5 border-t border-l" aria-hidden="true" />
    <span className="enva-site-corner top-2.5 right-2.5 border-t border-r" aria-hidden="true" />
    <span className="enva-site-corner bottom-2.5 left-2.5 border-b border-l" aria-hidden="true" />
    <span className="enva-site-corner bottom-2.5 right-2.5 border-b border-r" aria-hidden="true" />
  </>
);

/**
 * Reusable dramatic crimson-velvet theatre curtain drapes for Hero framing.
 */
export const SiteHeroCurtains: FC = () => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
    {/* Upper left velvet curtain sweep */}
    <svg
      viewBox="0 0 420 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute -left-10 -top-6 w-64 sm:w-88 lg:w-[30rem] opacity-90"
    >
      <defs>
        <linearGradient id="siteHeroCurtainL" x1="0%" y1="0%" x2="100%" y2="85%">
          <stop offset="0%" stopColor="#721616" />
          <stop offset="42%" stopColor="#460a0a" stopOpacity="0.9" />
          <stop offset="78%" stopColor="#260606" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#140504" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0 0 H390 C292 26 218 68 164 134 C112 198 62 272 0 330 Z"
        fill="url(#siteHeroCurtainL)"
      />
      <path
        d="M0 0 C96 34 148 88 122 162 C98 228 48 272 0 302"
        stroke="#9a2b25"
        strokeOpacity="0.34"
        strokeWidth="2"
      />
      <path
        d="M52 0 C138 30 198 76 176 144"
        stroke="#d7b06e"
        strokeOpacity="0.18"
        strokeWidth="1.2"
      />
    </svg>

    {/* Upper right velvet curtain sweep */}
    <svg
      viewBox="0 0 420 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute -right-10 -top-6 w-64 sm:w-88 lg:w-[30rem] opacity-85 scale-x-[-1]"
    >
      <defs>
        <linearGradient id="siteHeroCurtainR" x1="0%" y1="0%" x2="100%" y2="85%">
          <stop offset="0%" stopColor="#6a1515" />
          <stop offset="44%" stopColor="#420909" stopOpacity="0.88" />
          <stop offset="80%" stopColor="#240606" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#140504" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0 0 H380 C286 28 214 70 158 136 C108 198 58 268 0 326 Z"
        fill="url(#siteHeroCurtainR)"
      />
      <path
        d="M0 0 C92 34 142 88 116 158 C94 218 46 266 0 296"
        stroke="#982924"
        strokeOpacity="0.3"
        strokeWidth="2"
      />
      <path
        d="M48 0 C130 28 188 72 168 138"
        stroke="#d7b06e"
        strokeOpacity="0.16"
        strokeWidth="1.1"
      />
    </svg>

    {/* Lower side velvet floor gathers echoing the poster */}
    <svg
      viewBox="0 0 440 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="hidden sm:block absolute -left-12 bottom-0 w-72 md:w-96 lg:w-[28rem] opacity-72"
    >
      <defs>
        <linearGradient id="siteFloorCurtainL" x1="0%" y1="100%" x2="90%" y2="10%">
          <stop offset="0%" stopColor="#661414" stopOpacity="0.88" />
          <stop offset="55%" stopColor="#3c0909" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#080808" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0 200 V46 C54 68 102 98 158 118 C236 146 318 166 420 200 Z"
        fill="url(#siteFloorCurtainL)"
      />
      <path
        d="M0 96 C66 118 138 148 258 178"
        stroke="#9c2c25"
        strokeOpacity="0.32"
        strokeWidth="1.6"
      />
    </svg>

    <svg
      viewBox="0 0 440 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="hidden sm:block absolute -right-12 bottom-0 w-72 md:w-96 lg:w-[28rem] opacity-68 scale-x-[-1]"
    >
      <defs>
        <linearGradient id="siteFloorCurtainR" x1="0%" y1="100%" x2="90%" y2="10%">
          <stop offset="0%" stopColor="#621313" stopOpacity="0.84" />
          <stop offset="55%" stopColor="#380808" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#080808" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0 200 V54 C58 76 112 104 172 126 C248 152 326 170 420 200 Z"
        fill="url(#siteFloorCurtainR)"
      />
      <path
        d="M0 104 C72 126 146 154 268 182"
        stroke="#9c2c25"
        strokeOpacity="0.28"
        strokeWidth="1.5"
      />
    </svg>
  </div>
);

/**
 * Reusable section header lockup mirroring About Team's exact hierarchy.
 */
export const SiteSectionHeader: FC<{
  eyebrow: string;
  title: string;
  subtitle?: string;
  showCrest?: boolean;
}> = ({ eyebrow, title, subtitle, showCrest = true }) => (
  <div className="flex flex-col items-center text-center mb-12 sm:mb-14">
    {showCrest && <SiteReelCrest className="w-10 h-10 mb-4 opacity-95" />}

    <div className="flex items-center justify-center gap-3 w-full max-w-xs mb-3">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#d7b06e]/62" />
      <span className="enva-site-classic text-[0.68rem] sm:text-xs uppercase tracking-[0.26em] text-[#d7b06e] whitespace-nowrap">
        {eyebrow}
      </span>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#d7b06e]/62" />
    </div>

    <h2 className="enva-site-display enva-site-section-title font-bold text-[2.4rem] sm:text-[3.1rem] md:text-[3.5rem] leading-[1.06] tracking-[0.02em]">
      {title}
    </h2>

    {subtitle && (
      <p className="enva-site-italic italic mt-3 text-[1.12rem] sm:text-[1.28rem] text-[#e6d2ae]/85 max-w-xl">
        {subtitle}
      </p>
    )}
  </div>
);
