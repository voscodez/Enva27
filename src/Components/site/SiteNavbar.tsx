"use client";

import { useEffect, useState, type FC, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { SitePrakritiEmblem } from "../../theme/SiteDecor";
import "./entryHero.css";

interface NavItem {
  label: string;
  targetId: string;
  spyId?: string;
  to?: string;
}

const NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", targetId: "home", spyId: "home" },
  { label: "About", targetId: "about", spyId: "about" },
  { label: "Events", targetId: "events", spyId: "events" },
  { label: "Team", targetId: "team", spyId: "team", to: "/team" },
  { label: "Contact", targetId: "contact", spyId: "contact" },
];

const SiteNavbar: FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollActiveId, setScrollActiveId] = useState<string>("home");
  const pathname = usePathname();
  const router = useRouter();
  const isHomePage = pathname === "/";

  const activeId = !isHomePage
    ? pathname.startsWith("/events")
      ? "events"
      : pathname.startsWith("/team")
      ? "team"
      : ""
    : scrollActiveId;

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHomePage) return;

    const spyTargets = ["home", "about", "events", "contact"];
    const updateActive = () => {
      const marker = window.scrollY + 180;
      let current = "home";
      for (const id of spyTargets) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (marker >= top) current = id;
      }
      setScrollActiveId(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [isHomePage]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMenuOpen]);

  const handleNavClick = (
    event: MouseEvent<HTMLAnchorElement>,
    item: NavItem
  ) => {
    event.preventDefault();
    setIsMenuOpen(false);

    if (item.to) {
      router.push(item.to);
      return;
    }

    const { targetId } = item;
    if (!isHomePage) {
      router.push(`/#${targetId}`);
      setTimeout(() => {
        document
          .getElementById(targetId)
          ?.scrollIntoView({ behavior: "smooth" });
      }, 90);
      return;
    }

    if (targetId === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
    }
    setScrollActiveId(targetId);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-[100] transition-all duration-300 ${
        isScrolled || isMenuOpen
          ? "bg-[#190a08]/95 shadow-[0_6px_22px_-12px_rgba(0,0,0,0.92)]"
          : "enva-entry-navbar"
      }`}
    >
      {/* Subtle vintage print texture right across the header bar */}
      <div className="enva-entry-navbar-grain" aria-hidden="true" />

      <nav
        aria-label="Primary navigation"
        className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 h-[72px] md:h-[78px] flex items-center justify-between gap-4"
      >
        {/* Left brand lockup: dusty parchment Leaf + PRAKRITI / MSIT | presents */}
        <Link
          href="/#home"
          onClick={(e) => handleNavClick(e, NAV_ITEMS[0])}
          className="inline-flex items-center gap-2.5 sm:gap-3 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e4cca0] rounded-xs"
        >
          <SitePrakritiEmblem className="w-9 h-9 sm:w-10 sm:h-10 text-[#e4cca0] opacity-95 transition-opacity duration-250 group-hover:opacity-100 shrink-0" />
          <span className="flex flex-col items-center leading-none">
            <span className="enva-entry-classic text-[1rem] sm:text-[1.15rem] font-medium tracking-[0.2em] text-[#e7d4b0]">
              PRAKRITI
            </span>
            <span className="enva-entry-classic text-[0.6rem] sm:text-[0.64rem] tracking-[0.34em] text-[#cfa96e] mt-1">
              MSIT
            </span>
          </span>
          <span
            className="hidden sm:block h-8 w-px bg-[#b89259]/55 mx-1.5"
            aria-hidden="true"
          />
          <span className="hidden sm:inline enva-entry-script italic text-[1.45rem] sm:text-[1.6rem] font-medium text-[#e7d4b0]/90 tracking-[0.02em] -mt-0.5">
            presents
          </span>
        </Link>

        {/* Right navigation links — muted warm parchment serif */}
        <div className="hidden md:flex items-center gap-6 lg:gap-10">
          {NAV_ITEMS.map((item) => {
            const isActive = item.spyId ? activeId === item.spyId : false;
            return (
              <a
                key={item.label}
                href={item.to ?? `/#${item.targetId}`}
                onClick={(e) => handleNavClick(e, item)}
                aria-current={isActive ? "true" : undefined}
                className={`relative py-1.5 enva-entry-serif text-[0.94rem] lg:text-[1.02rem] tracking-[0.03em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e4cca0] rounded-xs ${
                  isActive
                    ? "text-[#e9d5ad] font-medium"
                    : "text-[#dcc6a0]/82 hover:text-[#f0dfc0]"
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#c9a15f] transition-all duration-250 ${
                    isActive
                      ? "opacity-90 scale-x-100"
                      : "opacity-0 scale-x-0"
                  }`}
                />
              </a>
            );
          })}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-[2px] border border-[#b89259]/55 bg-[#230e0b]/85 text-[#e7d4b0] hover:border-[#e4cca0] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e4cca0]"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label={
            isMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={isMenuOpen}
          aria-controls="enva-entry-mobile-menu"
        >
          {isMenuOpen ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* Dusty muted antique-gold bottom hairline */}
      <div className="enva-entry-nav-rule relative z-10 h-px w-full" aria-hidden="true" />

      {/* Mobile matte velvet drawer */}
      <div
        id="enva-entry-mobile-menu"
        className={`relative z-10 md:hidden overflow-hidden transition-all duration-300 ease-out bg-[#1d0b09]/98 border-[#b89259]/32 ${
          isMenuOpen
            ? "max-h-[420px] opacity-100 border-b"
            : "max-h-0 opacity-0 border-b-0 pointer-events-none"
        }`}
      >
        <div className="px-6 py-5 flex flex-col items-center">
          {NAV_ITEMS.map((item) => {
            const isActive = item.spyId ? activeId === item.spyId : false;
            return (
              <a
                key={item.label}
                href={item.to ?? `/#${item.targetId}`}
                onClick={(e) => handleNavClick(e, item)}
                className={`w-full max-w-xs py-3 text-center enva-entry-serif text-base tracking-[0.06em] border-b border-[#b89259]/18 last:border-b-0 transition-colors ${
                  isActive
                    ? "text-[#eddab4] font-medium"
                    : "text-[#dcc6a0]/82 hover:text-[#f0dfc0]"
                }`}
              >
                <span className="inline-flex items-center gap-2.5">
                  {isActive && (
                    <span className="w-1.5 h-1.5 rotate-45 bg-[#c9a15f]" aria-hidden="true" />
                  )}
                  {item.label}
                  {isActive && (
                    <span className="w-1.5 h-1.5 rotate-45 bg-[#c9a15f]" aria-hidden="true" />
                  )}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </header>
  );
};

export default SiteNavbar;
