"use client";

import type { FC } from "react";
import {
  SiteBrushBackdrop,
  SiteFrameCorners,
  SiteMarqueeDivider,
  SiteSectionHeader,
} from "../../theme/SiteDecor";
import { useReveal } from "../../theme/useReveal";

const CLIPS_URL =
  "https://drive.google.com/file/d/1YYSMh7V814pSgejllVHO6NMHiWoTTDAV/view?usp=sharing";

const SiteLastYearSensation: FC = () => {
  const { ref, isVisible } = useReveal<HTMLDivElement>(0.12);

  return (
    <div className="enva-site-stage-canvas w-full">
      <div className="enva-site-grain" aria-hidden="true" />
      <div className="enva-site-dust" aria-hidden="true" />

      <div
        ref={ref}
        className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-20 sm:pb-24 md:pb-28 pt-4"
      >
        <SiteMarqueeDivider className="mb-14 sm:mb-16 md:mb-20" />

        <div className="enva-site-reveal" data-visible={isVisible}>
          <SiteSectionHeader
            eyebrow="ENVA ’25 Highlight"
            title="Last Year’s Sensation"
            subtitle="A look back at the moment that lit up the stage."
          />
        </div>

        <div
          className="enva-site-reveal grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
          data-visible={isVisible}
          style={{ transitionDelay: "120ms" }}
        >
          {/* Copy Column */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
            <div className="enva-site-brush-banner -rotate-[1deg] px-7 sm:px-9 py-2.5 mb-6">
              <SiteBrushBackdrop className="absolute inset-0 w-full h-full" />
              <h3 className="relative z-10 enva-site-display font-bold text-2xl sm:text-3xl text-[#240f09]">
                Vivek Samtani
              </h3>
            </div>

            <p className="enva-site-body text-[1rem] sm:text-[1.08rem] leading-[1.85] text-[#efe0c6]/90 max-w-[50ch] lg:border-l-2 lg:border-[#c79a52]/65 lg:pl-5 mb-8">
              ENVA &rsquo;25 was headlined by an electrifying stand-up comedy set
              from Vivek Samtani, delivering a day packed with laughter, energy,
              and a packed audience. The performance quickly became one of the
              most talked-about moments of the fest.
            </p>

            <a
              href={CLIPS_URL}
              target="_blank"
              rel="noreferrer"
              style={{ "--notch-bg": "#1d0907" } as React.CSSProperties}
              className="enva-site-ticket-btn inline-flex items-center gap-2.5 px-8 py-3.5 rounded-[3px] enva-site-classic text-xs font-semibold uppercase tracking-[0.2em]"
            >
              <span>Watch Performance Clips</span>
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>

          {/* Framed Portrait Pair — respects native resolution so vs3.jpeg stays crisp */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end order-1 lg:order-2">
            <div className="relative w-full max-w-[440px] pb-10 sm:pb-8 sm:pr-10">
              {/* Primary crisp playbill portrait */}
              <figure className="enva-site-panel rounded-[4px] p-3 sm:p-3.5">
                <SiteFrameCorners />
                <div className="relative aspect-square w-full overflow-hidden rounded-[2px] border border-[#d7b06e]/40 bg-[#120504]">
                  <img
                    src="/LASTYEAR/vs2.webp"
                    alt="Vivek Samtani stand-up performance"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#160706]/82 via-[#160706]/25 to-transparent"
                    aria-hidden="true"
                  />
                </div>
                <figcaption className="pt-3 pb-0.5 text-center enva-site-classic text-[0.65rem] uppercase tracking-[0.24em] text-[#d7b06e]">
                  ENVA &rsquo;25 &middot; Headliner Set
                </figcaption>
              </figure>

              {/* Secondary cameo frame (kept compact near native 225px width so it never blurs) */}
              <figure className="enva-site-card absolute -bottom-2 right-2 sm:right-0 w-36 sm:w-44 rounded-[4px] p-2 shadow-[0_20px_42px_rgba(0,0,0,0.88)] rotate-[2.5deg]">
                <div className="aspect-square w-full overflow-hidden rounded-[2px] border border-[#d7b06e]/45 bg-[#120504]">
                  <img
                    src="/LASTYEAR/vs3.jpeg"
                    alt="Vivek Samtani live show"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <figcaption className="pt-1.5 text-center enva-site-italic italic text-[0.72rem] text-[#f3dfb8]/88">
                  Live on Stage
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SiteLastYearSensation;
