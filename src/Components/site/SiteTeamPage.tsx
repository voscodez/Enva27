"use client";

import { useEffect, useMemo, useState, type FC } from "react";
import Link from "next/link";
import Footer from "../Footer";
import { TEAM_MEMBERS, type TeamMember } from "../about/teamData";
import {
  SiteFrameCorners,
  SiteMarqueeDivider,
  SiteReelCrest,
} from "../../theme/SiteDecor";

const ALL_DEPARTMENTS = "All";

const TeamPhotoFallback: FC = () => (
  <div className="relative w-full h-full flex flex-col items-center justify-center bg-[radial-gradient(ellipse_at_center,rgba(92,19,19,0.34)_0%,rgba(20,7,5,0.96)_76%)] p-5 text-center select-none">
    <div
      className="pointer-events-none absolute inset-2.5 border border-[#d7b06e]/20 rounded-[1px]"
      aria-hidden="true"
    />
    <div className="mb-3 inline-flex items-center justify-center w-14 h-14 rounded-full border border-[#d7b06e]/40 bg-[#260c09]/90 text-[#d7b06e]/85">
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="8.5" r="3.4" />
        <path d="M5.5 19.5c0-3.2 2.9-5.8 6.5-5.8s6.5 2.6 6.5 5.8" />
      </svg>
    </div>
    <span className="enva-site-classic text-[0.58rem] uppercase tracking-[0.24em] text-[#d7b06e]/72">
      Portrait Pending
    </span>
  </div>
);

const TeamMemberCard: FC<{ member: TeamMember }> = ({ member }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(member.photo) && !imgFailed;

  return (
    <article className="enva-site-card group rounded-[4px] p-3.5 sm:p-4 flex flex-col h-full">
      <SiteFrameCorners />

      {/* Vintage 4:5 portrait frame with graceful fallback */}
      <div className="relative w-full aspect-[4/5] overflow-hidden rounded-[2px] border border-[#d7b06e]/40 bg-[#140605]">
        {showImage ? (
          <>
            <img
              src={member.photo as string}
              alt={
                member.alt ??
                (member.designation.trim()
                  ? `${member.name} — ${member.designation}, ${member.department}`
                  : `${member.name} — ${member.department}`)
              }
              loading="lazy"
              decoding="async"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#160706]/80 via-[#160706]/25 to-transparent"
              aria-hidden="true"
            />
          </>
        ) : (
          <TeamPhotoFallback />
        )}
      </div>

      {/* Member identity details: Full Name, Designation, Department */}
      <div className="pt-4 pb-1.5 px-1 text-center flex flex-col items-center flex-1">
        <div className="flex items-center gap-2 mb-2.5 w-14" aria-hidden="true">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#d7b06e]/55" />
          <span className="w-1 h-1 rotate-45 bg-[#f0d295]/80" />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#d7b06e]/55" />
        </div>

        <h2 className="enva-site-display text-[1.18rem] sm:text-[1.24rem] font-semibold leading-snug tracking-[0.015em] text-[#f3dfb8]">
          {member.name}
        </h2>

        {member.designation.trim() && (
          <p className="enva-site-italic italic mt-1 text-[1.02rem] leading-snug text-[#e6d2ae]/88">
            {member.designation}
          </p>
        )}

        <p className="enva-site-classic mt-auto pt-2.5 text-[0.66rem] sm:text-[0.7rem] uppercase tracking-[0.2em] text-[#d7b06e]">
          {member.department}
        </p>
      </div>
    </article>
  );
};

const SiteTeamPage: FC = () => {
  const [activeDepartment, setActiveDepartment] =
    useState<string>(ALL_DEPARTMENTS);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const departments = useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    for (const member of TEAM_MEMBERS) {
      const dept = member.department.trim();
      if (dept && !seen.has(dept)) {
        seen.add(dept);
        list.push(dept);
      }
    }
    return list;
  }, []);

  const filteredMembers = useMemo(() => {
    if (activeDepartment === ALL_DEPARTMENTS) return TEAM_MEMBERS;
    return TEAM_MEMBERS.filter(
      (member) => member.department.trim() === activeDepartment
    );
  }, [activeDepartment]);

  const gridWidthClass =
    filteredMembers.length === 1
      ? "grid-cols-1 max-w-sm mx-auto"
      : filteredMembers.length === 2
      ? "grid-cols-1 sm:grid-cols-2 max-w-2xl mx-auto"
      : filteredMembers.length === 3
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto"
      : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";

  return (
    <div className="enva-site-velvet-canvas min-h-screen flex flex-col">
      <div className="enva-site-grain" aria-hidden="true" />
      <div className="enva-site-dust" aria-hidden="true" />

      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-12 pt-28 sm:pt-32 pb-16 sm:pb-24">
        {/* Back to Home navigation */}
        <div className="mb-10 flex items-center justify-between gap-4 flex-wrap">
          <Link
            href="/"
            className="enva-site-ticket-outline px-5 py-2.5 rounded-[3px] enva-site-classic text-[0.7rem] uppercase tracking-[0.2em] inline-flex items-center gap-2"
          >
            <span aria-hidden="true">&larr;</span>
            <span>Back to Home</span>
          </Link>

          <span className="enva-site-classic text-[0.68rem] uppercase tracking-[0.26em] text-[#d7b06e]">
            Cast &amp; Crew
          </span>
        </div>

        {/* Concise Theme-Matched Heading */}
        <header className="flex flex-col items-center text-center mb-10 sm:mb-12">
          <SiteReelCrest className="w-9 h-9 mb-3 opacity-95" />
          <div className="flex items-center justify-center gap-3 w-full max-w-xs mb-2.5">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#d7b06e]/60" />
            <span className="enva-site-classic text-[0.66rem] sm:text-xs uppercase tracking-[0.26em] text-[#d7b06e] whitespace-nowrap">
              ENVA &rsquo;27 &middot; Prakriti MSIT
            </span>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#d7b06e]/60" />
          </div>
          <h1 className="enva-site-display enva-site-section-title font-bold text-4xl sm:text-5xl leading-[1.08] tracking-[0.02em]">
            Core Team
          </h1>
          <p className="enva-site-italic italic mt-2.5 text-[1.1rem] sm:text-[1.24rem] text-[#e6d2ae]/85 max-w-lg">
            The dedicated core behind the curtain.
          </p>
        </header>

        <SiteMarqueeDivider className="mb-10 sm:mb-12" />

        {/* Simple department filter (shown automatically when 2+ departments exist) */}
        {departments.length >= 2 && (
          <div
            className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-10"
            role="group"
            aria-label="Filter team members by department"
          >
            {[ALL_DEPARTMENTS, ...departments].map((dept) => {
              const isActive = activeDepartment === dept;
              return (
                <button
                  key={dept}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveDepartment(dept)}
                  className={`rounded-[3px] border px-4 h-9 enva-site-classic text-[0.66rem] uppercase tracking-[0.2em] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f0d295] ${
                    isActive
                      ? "border-[#f0d295]/85 bg-[#5c1313] text-[#fff2d6]"
                      : "border-[#d7b06e]/40 bg-[#1e0a08]/80 text-[#e6d2ae] hover:border-[#f0d295]/80 hover:bg-[#5c1313]/75 hover:text-[#fff2d6]"
                  }`}
                >
                  {dept}
                </button>
              );
            })}
          </div>
        )}

        {/* Responsive Team Member Grid */}
        {filteredMembers.length > 0 ? (
          <div className={`grid gap-6 sm:gap-7 ${gridWidthClass}`}>
            {filteredMembers.map((member) => (
              <TeamMemberCard key={member.id} member={member} />
            ))}
          </div>
        ) : (
          <div className="enva-site-panel rounded-[4px] max-w-lg mx-auto px-8 py-12 text-center">
            <SiteFrameCorners />
            <p className="enva-site-italic italic text-lg text-[#e6d2ae]/88">
              No team members are currently listed for this department.
            </p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default SiteTeamPage;
