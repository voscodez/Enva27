import type { FC } from "react";
import Link from "next/link";
import { SiteFrameCorners } from "../../theme/SiteDecor";
import {
  cleanLocation,
  getShortExcerpt,
  type FestEvent,
} from "./eventTypes";

interface SiteEventCardProps {
  event: FestEvent;
  passNumber: number;
}

const SiteEventCard: FC<SiteEventCardProps> = ({ event, passNumber }) => {
  const venue = cleanLocation(event.location);
  const excerpt = getShortExcerpt(event);
  const passLabel = String(passNumber).padStart(2, "0");

  return (
    <article className="enva-site-card group rounded-[4px] flex flex-col h-full overflow-hidden">
      <SiteFrameCorners />

      {/* Top Admit-One Pass Section */}
      <div className="p-5 sm:p-6 pb-4 flex flex-col items-center text-center flex-1">
        {/* Pass index + clapperboard emblem */}
        <div className="w-full flex items-center justify-between text-[0.62rem] uppercase tracking-[0.22em] text-[#d7b06e]/80 enva-site-classic mb-4">
          <span>Pass {passLabel}</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-1 h-1 rotate-45 bg-[#f0d295]/75" aria-hidden="true" />
            <span>ENVA &rsquo;27</span>
          </span>
        </div>

        <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-full border border-[#d7b06e]/45 bg-[#2a0e0b]/90 text-[#f0d295] transition-colors duration-300 group-hover:border-[#f0d295]/85 group-hover:bg-[#5c1313]/55">
          <svg
            width="22"
            height="22"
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
        </div>

        <span className="enva-site-classic text-[0.6rem] uppercase tracking-[0.26em] text-[#d7b06e]/90 mb-1.5">
          Exclusive Invitation
        </span>

        <h3 className="enva-site-display text-[1.45rem] sm:text-[1.52rem] font-bold leading-snug text-[#f3dfb8] mb-3">
          {event.eventName}
        </h3>

        <p className="enva-site-body text-[0.86rem] leading-[1.68] text-[#e6d2ae]/78 line-clamp-3 mb-5 max-w-[30ch]">
          {excerpt}
        </p>

        {/* Venue chip */}
        <div className="mt-auto w-full rounded-[3px] border border-[#d7b06e]/28 bg-[#140605]/80 px-3.5 py-2.5 flex flex-col items-center">
          <span className="enva-site-classic text-[0.58rem] uppercase tracking-[0.26em] text-[#d7b06e]/80 mb-0.5">
            Location
          </span>
          <span className="enva-site-body text-sm font-medium text-[#f3dfb8] inline-flex items-center gap-1.5">
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-[#f0d295] shrink-0"
              aria-hidden="true"
            >
              <path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11z" />
              <circle cx="12" cy="10" r="2.4" />
            </svg>
            <span>{venue}</span>
          </span>
        </div>
      </div>

      {/* Perforated cinema ticket rip divider */}
      <div
        className="enva-site-ticket-rip px-4"
        style={{ "--rip-bg": "#1d0907" } as React.CSSProperties}
        aria-hidden="true"
      >
        <div className="w-full border-t border-dashed border-[#d7b06e]/42" />
      </div>

      {/* Ticket Stub Actions */}
      <div className="px-5 pt-3 pb-5 flex items-center justify-center gap-3">
        <Link
          href={`/events/${event.id}`}
          className="enva-site-ticket-outline flex-1 py-2.5 px-3 rounded-[3px] enva-site-classic text-[0.66rem] uppercase tracking-[0.2em] text-center"
        >
          Info
        </Link>

        {event.registrationLink ? (
          <a
            href={event.registrationLink}
            target="_blank"
            rel="noreferrer"
            style={{ "--notch-bg": "#160605" } as React.CSSProperties}
            className="enva-site-ticket-btn flex-1 py-2.5 px-3 rounded-[3px] enva-site-classic text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-center"
          >
            Register
          </a>
        ) : (
          <Link
            href={`/events/${event.id}`}
            style={{ "--notch-bg": "#160605" } as React.CSSProperties}
            className="enva-site-ticket-btn flex-1 py-2.5 px-3 rounded-[3px] enva-site-classic text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-center"
          >
            View
          </Link>
        )}
      </div>
    </article>
  );
};

export default SiteEventCard;
