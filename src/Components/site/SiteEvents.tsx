"use client";

import type { FC } from "react";
import rawEventsData from "../../data/Details.json";
import { SiteSectionHeader } from "../../theme/SiteDecor";
import { useReveal } from "../../theme/useReveal";
import SiteEventCard from "./SiteEventCard";
import type { FestEvent } from "./eventTypes";

const eventsData = rawEventsData as readonly FestEvent[];

const SiteEvents: FC = () => {
  const { ref, isVisible } = useReveal<HTMLDivElement>(0.08);

  return (
    <div className="enva-site-events-canvas w-full">
      <div className="enva-site-grain" aria-hidden="true" />
      <div className="enva-site-dust" aria-hidden="true" />

      <div
        ref={ref}
        className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-20 sm:pt-24 md:pt-28 pb-20 sm:pb-24"
      >
        <div className="enva-site-reveal" data-visible={isVisible}>
          <SiteSectionHeader
            eyebrow="Now Showing · ENVA ’27"
            title="Featured Events"
            subtitle="Step into the spotlight and claim your festival pass."
          />
        </div>

        <div
          className="enva-site-reveal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-7"
          data-visible={isVisible}
          style={{ transitionDelay: "120ms" }}
        >
          {eventsData.map((event, idx) => (
            <SiteEventCard key={event.id} event={event} passNumber={idx + 1} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SiteEvents;
