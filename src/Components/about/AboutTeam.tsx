"use client";

import { useMemo, useState, type FC } from "react";
import { FrameCorners, MarqueeDivider, SmallReelCrest } from "./CinemaDecor";
import type { TeamMember } from "./teamData";
import { useInView } from "./useInView";

interface AboutTeamProps {
  members: readonly TeamMember[];
}

const ALL_DEPARTMENTS = "All";

const TeamMemberCard: FC<{ member: TeamMember }> = ({ member }) => (
  <article className="enva27-team-card group rounded-[4px] p-3.5 sm:p-4 flex flex-col">
    <FrameCorners />

    {/* Undistorted 4:5 portrait window */}
    <div className="relative w-full aspect-[4/5] overflow-hidden rounded-[2px] border border-[#d7b06e]/35 bg-[#120504]">
      <img
        src={member.photo ?? undefined}
        alt={member.alt ?? `${member.name} — ${member.department}`}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.035]"
      />
      {/* Gentle bottom-only matte vignette bridging photo to nameplate */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#160706]/80 via-[#160706]/25 to-transparent"
        aria-hidden="true"
      />
    </div>

    {/* Member identity nameplate: Full name + Department */}
    <div className="pt-4 pb-1.5 px-1 text-center flex flex-col items-center">
      <div className="flex items-center gap-2 mb-2.5 w-16" aria-hidden="true">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#d7b06e]/55" />
        <span className="w-1 h-1 rotate-45 bg-[#f0d295]/85" />
        <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#d7b06e]/55" />
      </div>

      <h3 className="enva27-font-display text-[1.18rem] sm:text-[1.26rem] font-semibold leading-snug tracking-[0.015em] text-[#f3dfb8]">
        {member.name}
      </h3>

      <p className="enva27-font-classic mt-1.5 text-[0.7rem] sm:text-[0.74rem] uppercase tracking-[0.2em] text-[#d7b06e]">
        {member.department}
      </p>
    </div>
  </article>
);

const AboutTeam: FC<AboutTeamProps> = ({ members }) => {
  const { ref: sectionRef, isVisible } = useInView<HTMLDivElement>(0.1);
  const [activeDepartment, setActiveDepartment] = useState<string>(ALL_DEPARTMENTS);

  const departments = useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    for (const member of members) {
      const dept = member.department.trim();
      if (dept && !seen.has(dept)) {
        seen.add(dept);
        list.push(dept);
      }
    }
    return list;
  }, [members]);

  const filteredMembers = useMemo(() => {
    if (activeDepartment === ALL_DEPARTMENTS) return members;
    return members.filter(
      (member) => member.department.trim() === activeDepartment
    );
  }, [members, activeDepartment]);

  const gridColumnClass =
    filteredMembers.length === 1
      ? "grid-cols-1 max-w-sm mx-auto"
      : filteredMembers.length === 2
      ? "grid-cols-1 sm:grid-cols-2 max-w-2xl mx-auto"
      : filteredMembers.length === 3
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";

  return (
    <div
      id="team"
      ref={sectionRef}
      className="relative z-10 scroll-mt-24 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-20 sm:pb-24 md:pb-28"
    >
      {/* Ornate transition divider between About ENVA and About Team */}
      <MarqueeDivider className="mb-14 sm:mb-16 md:mb-20" />

      {/* Section Header */}
      <div
        className="enva27-reveal flex flex-col items-center text-center mb-12 sm:mb-14"
        data-visible={isVisible}
      >
        <SmallReelCrest className="w-10 h-10 mb-4 opacity-95" />

        <div className="flex items-center justify-center gap-3 w-full max-w-xs mb-3">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#d7b06e]/60" />
          <span className="enva27-font-classic text-[0.68rem] sm:text-xs uppercase tracking-[0.26em] text-[#d7b06e]">
            ENVA &rsquo;27
          </span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#d7b06e]/60" />
        </div>

        <h2 className="enva27-font-display enva27-section-title font-bold text-[2.5rem] sm:text-[3.2rem] md:text-[3.6rem] leading-[1.06] tracking-[0.02em]">
          About Team
        </h2>

        <p className="enva27-font-italic italic mt-3 text-[1.15rem] sm:text-[1.3rem] text-[#e6d2ae]/85 max-w-lg">
          The dedicated core behind the curtain.
        </p>
      </div>

      {/* Populated Team State */}
      {members.length > 0 ? (
        <div
          className="enva27-reveal"
          data-visible={isVisible}
          style={{ transitionDelay: "120ms" }}
        >
          {/* Department Filter Tabs — shown automatically when 2+ departments exist */}
          {departments.length >= 2 && (
            <div
              className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-10 sm:mb-12"
              role="group"
              aria-label="Filter team members by department"
            >
              {[ALL_DEPARTMENTS, ...departments].map((dept) => (
                <button
                  key={dept}
                  type="button"
                  aria-pressed={activeDepartment === dept}
                  onClick={() => setActiveDepartment(dept)}
                  className="enva27-ticket-tab rounded-[3px] px-4 py-2 text-[0.68rem] sm:text-xs uppercase tracking-[0.2em] cursor-pointer enva27-font-classic focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f0d295]"
                >
                  {dept}
                </button>
              ))}
            </div>
          )}

          {/* Responsive Member Cards Grid */}
          <div className={`grid gap-6 sm:gap-7 lg:gap-8 ${gridColumnClass}`}>
            {filteredMembers.map((member) => (
              <TeamMemberCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      ) : (
        /* Clean, honest awaiting-data frame — zero fake members or stock avatars */
        <div
          className="enva27-reveal max-w-2xl mx-auto"
          data-visible={isVisible}
          style={{ transitionDelay: "120ms" }}
        >
          <div className="relative rounded-[4px] border border-[#d7b06e]/40 bg-[radial-gradient(ellipse_at_center,rgba(92,19,19,0.28)_0%,rgba(22,8,6,0.92)_72%)] px-6 sm:px-10 py-12 sm:py-14 text-center shadow-[inset_0_0_0_6px_rgba(18,6,5,0.82),inset_0_0_0_7px_rgba(215,176,110,0.18),0_20px_48px_-20px_rgba(0,0,0,0.88)]">
            <FrameCorners />

            {/* Minimal ensemble icon echoing the reference's "Our Team" motif */}
            <div className="mx-auto mb-5 inline-flex items-center justify-center w-14 h-14 rounded-full border border-[#d7b06e]/45 bg-[#2a0e0b]/85 text-[#f0d295]">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="8" r="3" />
                <path d="M6.5 19c0-2.6 2.5-4.8 5.5-4.8s5.5 2.2 5.5 4.8" />
                <circle cx="5.5" cy="10" r="2" />
                <path d="M2 18.5c0-1.7 1.2-3 2.9-3.5" />
                <circle cx="18.5" cy="10" r="2" />
                <path d="M22 18.5c0-1.7-1.2-3-2.9-3.5" />
              </svg>
            </div>

            <p className="enva27-font-classic text-[0.68rem] sm:text-xs uppercase tracking-[0.26em] text-[#d7b06e] mb-2">
              Cast &amp; Crew Roster
            </p>

            <h3 className="enva27-font-display text-2xl sm:text-[1.8rem] font-semibold text-[#f3dfb8] mb-3">
              Core Team Coming Soon
            </h3>

            <p className="enva27-font-body text-sm sm:text-[0.98rem] leading-relaxed text-[#e6d2ae]/85 max-w-md mx-auto">
              The ENVA &rsquo;27 core team lineup will be unveiled here once
              finalized, showcasing every member&rsquo;s photograph, full name,
              and department.
            </p>

            <div className="mt-7 pt-5 border-t border-[#dfc28d]/18 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[0.66rem] uppercase tracking-[0.22em] text-[#d7b06e]/85 enva27-font-classic">
              <span>Photograph</span>
              <span className="w-1 h-1 rotate-45 bg-[#f0d295]/70" aria-hidden="true" />
              <span>Full Name</span>
              <span className="w-1 h-1 rotate-45 bg-[#f0d295]/70" aria-hidden="true" />
              <span>Department</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AboutTeam;
