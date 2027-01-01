"use client";

import { useCallback, useEffect, useMemo, useState, type FC } from "react";
import { sponsorLogos } from "../../assets/images/Sponsors";
import { SiteMarqueeDivider, SiteSectionHeader } from "../../theme/SiteDecor";
import { useReveal } from "../../theme/useReveal";

const AUTO_INTERVAL_MS = 2800;

const SiteSponsors: FC = () => {
  const { ref, isVisible } = useReveal<HTMLDivElement>(0.1);
  const [startIndex, setStartIndex] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(5);
  const [isHovered, setIsHovered] = useState(false);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);

  const total = sponsorLogos.length;

  useEffect(() => {
    const updateCount = () => {
      if (window.innerWidth >= 1024) setSlidesToShow(5);
      else if (window.innerWidth >= 768) setSlidesToShow(3);
      else setSlidesToShow(2);
    };
    updateCount();
    window.addEventListener("resize", updateCount);
    return () => window.removeEventListener("resize", updateCount);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPrefersReduced(mq.matches);
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);

  const next = useCallback(() => {
    setStartIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    setStartIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const isPlaying = !isHovered && !isUserPaused && !showAll && !prefersReduced;

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(next, AUTO_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isPlaying, next]);

  // Smooth wrap-around slice so carousel never jumps abruptly
  const visibleLogos = useMemo(
    () =>
      Array.from({ length: Math.min(slidesToShow, total) }, (_, offset) => {
        const idx = (startIndex + offset) % total;
        return { logo: sponsorLogos[idx], idx };
      }),
    [startIndex, slidesToShow, total]
  );

  const progressPercent = ((startIndex + 1) / total) * 100;

  return (
    <div className="enva-site-stage-canvas w-full">
      <div className="enva-site-grain" aria-hidden="true" />
      <div className="enva-site-dust" aria-hidden="true" />

      <div
        ref={ref}
        className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-20 sm:pb-24 md:pb-28 pt-2"
      >
        <SiteMarqueeDivider className="mb-14 sm:mb-16 md:mb-20" />

        <div className="enva-site-reveal" data-visible={isVisible}>
          <SiteSectionHeader
            eyebrow="Our Partners"
            title="Former Sponsors"
            subtitle="Brands and partners who have powered ENVA through the years."
          />
        </div>

        <div
          className="enva-site-reveal"
          data-visible={isVisible}
          style={{ transitionDelay: "120ms" }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {showAll ? (
            /* Full 22-logo antique plaque grid (centered symmetrical final row) */
            <div className="flex flex-wrap justify-center gap-4 sm:gap-5">
              {sponsorLogos.map((logo, idx) => (
                <div
                  key={`all-sponsor-${idx}`}
                  className="enva-site-plaque w-[calc(50%-0.5rem)] sm:w-[152px] md:w-[162px] aspect-square rounded-[4px] p-4 flex items-center justify-center"
                >
                  <img
                    src={logo}
                    alt={`Former sponsor logo ${idx + 1}`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain"
                  />
                </div>
              ))}
            </div>
          ) : (
            /* Marquee carousel reel */
            <>
              <div className="relative rounded-[4px] border-y border-[#d7b06e]/32 bg-[#160705]/55 py-8 sm:py-10 px-4 sm:px-8">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 items-center justify-items-center">
                  {visibleLogos.map(({ logo, idx }) => (
                    <div
                      key={`reel-${idx}`}
                      className="enva-site-plaque w-full max-w-[176px] aspect-square rounded-[4px] p-4 flex items-center justify-center"
                    >
                      <img
                        src={logo}
                        alt={`Former sponsor logo ${idx + 1}`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Controls bar matching locked About carousel language */}
              <div className="mt-6 flex items-center justify-between gap-4 px-1">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous sponsors"
                    style={{ "--notch-bg": "#1a0807" } as React.CSSProperties}
                    className="enva-site-ticket-btn w-11 h-9 rounded-[3px] inline-flex items-center justify-center cursor-pointer"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M15 18l-6-6 6-6" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next sponsors"
                    style={{ "--notch-bg": "#1a0807" } as React.CSSProperties}
                    className="enva-site-ticket-btn w-11 h-9 rounded-[3px] inline-flex items-center justify-center cursor-pointer"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </button>
                </div>

                <div
                  className="hidden sm:block flex-1 h-[2px] bg-[#d7b06e]/20 relative overflow-hidden rounded-full"
                  aria-hidden="true"
                >
                  <div
                    className="h-full bg-gradient-to-r from-[#b08643] via-[#f0d295] to-[#e9a94f] transition-all duration-500 ease-out"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>

                <div className="flex items-center gap-3">
                  <span className="enva-site-classic tabular-nums text-[0.68rem] uppercase tracking-[0.2em] text-[#e6d2ae]/85">
                    {String(startIndex + 1).padStart(2, "0")} / {total}
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsUserPaused((p) => !p)}
                    aria-pressed={isUserPaused}
                    aria-label={isUserPaused ? "Resume sponsor reel" : "Pause sponsor reel"}
                    className="enva-site-ticket-outline px-3 h-9 rounded-[3px] enva-site-classic text-[0.64rem] uppercase tracking-[0.18em] cursor-pointer"
                  >
                    {isUserPaused ? "Play" : "Pause"}
                  </button>
                </div>
              </div>
            </>
          )}

          {/* View-all toggle */}
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="enva-site-ticket-outline px-6 py-2.5 rounded-[3px] enva-site-classic text-[0.68rem] uppercase tracking-[0.22em] cursor-pointer"
            >
              {showAll ? "Back to Marquee Reel" : `View All ${total} Partners`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SiteSponsors;
