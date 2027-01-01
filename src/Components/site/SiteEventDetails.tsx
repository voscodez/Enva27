"use client";

import { useEffect, type FC } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import rawEventsData from "../../data/Details.json";
import Footer from "../Footer";
import {
  SiteFrameCorners,
  SiteMarqueeDivider,
  SiteReelCrest,
  SiteTitleSwoosh,
} from "../../theme/SiteDecor";
import {
  cleanLocation,
  formatTeamSize,
  type FestEvent,
} from "./eventTypes";

const eventsData = rawEventsData as readonly FestEvent[];

const SiteEventDetails: FC = () => {
  const params = useParams<{ id: string }>();
  const id = params?.id;
  const router = useRouter();

  const event = eventsData.find((item) => item.id === Number(id));
  const relatedEvents = eventsData
    .filter((item) => item.id !== Number(id))
    .slice(0, 4);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [id]);

  if (!event) {
    return (
      <div className="enva-site-velvet-canvas min-h-screen flex flex-col">
        <div className="enva-site-grain" aria-hidden="true" />
        <main className="relative z-10 flex-1 flex items-center justify-center px-5 pt-28 pb-20">
          <div className="enva-site-panel rounded-[4px] max-w-lg w-full px-8 py-12 text-center">
            <SiteFrameCorners />
            <SiteReelCrest className="w-10 h-10 mx-auto mb-4" />
            <p className="enva-site-classic text-xs uppercase tracking-[0.26em] text-[#d7b06e] mb-2">
              Archive Error
            </p>
            <h1 className="enva-site-display text-3xl font-bold text-[#f3dfb8] mb-3">
              Event Not Found
            </h1>
            <p className="enva-site-body text-sm text-[#e6d2ae]/82 mb-7">
              This festival pass could not be located. Explore the full ENVA &rsquo;27 lineup on the home page.
            </p>
            <Link
              href="/"
              style={{ "--notch-bg": "#180706" } as React.CSSProperties}
              className="enva-site-ticket-btn inline-flex items-center gap-2 px-7 py-3 rounded-[3px] enva-site-classic text-xs uppercase tracking-[0.22em]"
            >
              &larr; Return Home
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const venue = cleanLocation(event.location);
  const teamSize = formatTeamSize(event.min, event.max);
  const passLabel = String(event.id).padStart(2, "0");

  return (
    <div className="enva-site-velvet-canvas min-h-screen flex flex-col">
      <div className="enva-site-grain" aria-hidden="true" />
      <div className="enva-site-dust" aria-hidden="true" />

      <main className="relative z-10 flex-1 max-w-5xl w-full mx-auto px-5 sm:px-8 lg:px-12 pt-28 sm:pt-32 pb-16 sm:pb-20">
        {/* Top back navigation */}
        <div className="mb-8 flex items-center justify-between gap-4 flex-wrap">
          <button
            type="button"
            onClick={() => router.back()}
            className="enva-site-ticket-outline px-5 py-2.5 rounded-[3px] enva-site-classic text-[0.7rem] uppercase tracking-[0.2em] inline-flex items-center gap-2 cursor-pointer"
          >
            <span aria-hidden="true">&larr;</span>
            <span>Back</span>
          </button>

          <span className="enva-site-classic text-[0.68rem] uppercase tracking-[0.26em] text-[#d7b06e]">
            Official Pass &middot; {passLabel}
          </span>
        </div>

        {/* Main Vintage Programme Card */}
        <article className="enva-site-panel rounded-[4px] p-6 sm:p-10 md:p-12">
          <SiteFrameCorners />

          <div className="flex flex-col items-center text-center mb-8 sm:mb-10">
            <SiteReelCrest className="w-10 h-10 mb-4" />
            <span className="enva-site-classic text-[0.68rem] uppercase tracking-[0.28em] text-[#d7b06e] mb-2">
              Exclusive Invitation &middot; ENVA &rsquo;27
            </span>
            <h1 className="enva-site-display enva-site-poster-title text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[1.04]">
              {event.eventName}
            </h1>
            <SiteTitleSwoosh className="w-48 sm:w-56 mt-3" />
          </div>

          {/* Info meta strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 border-y border-[#dfc28d]/22 mb-8">
            <div className="flex flex-col items-center justify-center text-center py-5 px-4">
              <span className="enva-site-classic text-[0.62rem] uppercase tracking-[0.26em] text-[#d7b06e]/85 mb-1">
                Location
              </span>
              <span className="enva-site-body text-base sm:text-lg text-[#f3dfb8] inline-flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="text-[#f0d295] shrink-0" aria-hidden="true">
                  <path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11z" />
                  <circle cx="12" cy="10" r="2.4" />
                </svg>
                <span>{venue}</span>
              </span>
            </div>

            <div className="flex flex-col items-center justify-center text-center py-5 px-4 border-t sm:border-t-0 sm:border-l border-[#dfc28d]/22">
              <span className="enva-site-classic text-[0.62rem] uppercase tracking-[0.26em] text-[#d7b06e]/85 mb-1">
                Team Size
              </span>
              <span className="enva-site-body text-base sm:text-lg text-[#f3dfb8]">
                {teamSize}
              </span>
            </div>
          </div>

          {/* Full description */}
          <div className="space-y-6 max-w-3xl mx-auto">
            <p className="enva-site-body text-[1rem] sm:text-[1.08rem] leading-[1.85] text-[#f0e2c8]/90">
              {event.description}
            </p>

            {event.details?.trim() && (
              <div className="rounded-[3px] border border-[#d7b06e]/28 bg-[#140605]/75 p-5 sm:p-6">
                <h2 className="enva-site-classic text-[0.72rem] uppercase tracking-[0.24em] text-[#d7b06e] mb-3">
                  Event Details &amp; Highlights
                </h2>
                <p className="enva-site-body text-[0.96rem] sm:text-[1rem] leading-[1.85] text-[#e6d2ae]/88 whitespace-pre-line">
                  {event.details.trim()}
                </p>
              </div>
            )}
          </div>

          {/* Ticket CTA */}
          {event.registrationLink && (
            <div className="mt-10 flex flex-col items-center gap-3">
              <a
                href={event.registrationLink}
                target="_blank"
                rel="noreferrer"
                style={{ "--notch-bg": "#1a0806" } as React.CSSProperties}
                className="enva-site-ticket-btn inline-flex items-center gap-2.5 px-10 py-3.5 rounded-[3px] enva-site-classic text-xs sm:text-[0.8rem] font-semibold uppercase tracking-[0.22em]"
              >
                <span>Register Now</span>
                <span aria-hidden="true">&rarr;</span>
              </a>
              <span className="enva-site-italic italic text-sm text-[#d7b06e]/75">
                Opens official registration form in a new tab
              </span>
            </div>
          )}
        </article>

        {/* Explore More Events */}
        <div className="mt-16">
          <SiteMarqueeDivider className="mb-10" />
          <h2 className="enva-site-display text-2xl sm:text-3xl font-bold text-[#f3dfb8] text-center mb-7">
            More From the Lineup
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedEvents.map((item) => (
              <Link
                key={item.id}
                href={`/events/${item.id}`}
                className="enva-site-card rounded-[4px] px-4 py-5 text-center flex flex-col items-center gap-1.5"
              >
                <span className="enva-site-classic text-[0.58rem] uppercase tracking-[0.24em] text-[#d7b06e]/80">
                  Pass {String(item.id).padStart(2, "0")}
                </span>
                <span className="enva-site-display text-lg font-semibold text-[#f3dfb8]">
                  {item.eventName}
                </span>
                <span className="enva-site-italic italic text-sm text-[#e6d2ae]/75">
                  {cleanLocation(item.location)}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default SiteEventDetails;
