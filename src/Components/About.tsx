"use client";

import { useEffect, type FC } from "react";
import Link from "next/link";
import AboutEnva from "./about/AboutEnva";
import { VelvetCurtainAccents } from "./about/CinemaDecor";
import "./about/about.css";

const ENVA27_FONTS_HREF =
  "https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500;1,600;1,700&family=Lora:ital,wght@0,400;0,500;0,600;1,400&family=Playfair+Display:ital,wght@0,600;0,700;0,800;0,900;1,600;1,700&display=swap";

const About: FC = () => {
  // Load ENVA '27 cinema typography lazily without modifying global CSS
  useEffect(() => {
    const linkId = "enva27-about-fonts";
    if (document.getElementById(linkId)) return;

    const link = document.createElement("link");
    link.id = linkId;
    link.rel = "stylesheet";
    link.href = ENVA27_FONTS_HREF;
    document.head.appendChild(link);
  }, []);

  return (
    <div className="enva27-about w-full">
      {/* Subtle vintage atmospheric layers */}
      <div className="enva27-grain" aria-hidden="true" />
      <div className="enva27-dust" aria-hidden="true" />
      <VelvetCurtainAccents />

      {/* Sub-section A: About ENVA (preserved untouched) */}
      <AboutEnva />

      {/* Compact Meet the Team trigger aligned strictly to the info strip above */}
      <div className="relative z-20 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 -mt-10 sm:-mt-12 pb-16 sm:pb-20">
        <Link
          href="/team"
          aria-label="Meet the Team — navigate to the ENVA '27 Core Team page"
          className="group flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border border-[#d7b06e]/40 bg-[#160705]/45 backdrop-blur-[2px] px-5 sm:px-7 py-4 sm:py-5 transition-colors hover:border-[#d7b06e]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f0d295]"
        >
          <div className="text-left">
            <p className="enva27-font-classic text-[0.68rem] sm:text-xs uppercase tracking-[0.26em] text-[#d7b06e]">
              Cast &amp; Crew
            </p>
            <p className="enva27-font-italic italic mt-0.5 text-[1.06rem] sm:text-[1.18rem] text-[#e6d2ae]/88 leading-snug">
              The dedicated core behind the curtain.
            </p>
          </div>

          <span className="inline-flex items-center justify-center gap-2 shrink-0 self-start sm:self-center rounded-[3px] border border-[#d7b06e]/40 bg-[#1e0a08]/80 px-4 h-9 text-[0.65rem] sm:text-[0.68rem] uppercase tracking-[0.2em] text-[#e6d2ae] transition-colors group-hover:border-[#f0d295]/80 group-hover:bg-[#5c1313] group-hover:text-[#fff2d6] enva27-font-classic">
            <span>Meet the Team</span>
            <span aria-hidden="true">&rarr;</span>
          </span>
        </Link>
      </div>

      {/* Delicate bottom edge fade divider back into the rest of the page */}
      <div
        className="relative z-10 h-px w-full bg-gradient-to-r from-transparent via-[#c79a52]/40 to-transparent"
        aria-hidden="true"
      />
    </div>
  );
};

export default About;
