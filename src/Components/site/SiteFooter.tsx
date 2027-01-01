"use client";

import type { FC, MouseEvent } from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { usePathname, useRouter } from "next/navigation";
import { SiteMarqueeDivider, SitePrakritiEmblem } from "../../theme/SiteDecor";

const SOCIALS = [
  {
    label: "Prakriti MSIT on Facebook",
    icon: FaFacebookF,
    url: "https://facebook.com/msitprakriti",
  },
  {
    label: "Prakriti MSIT on Instagram",
    icon: FaInstagram,
    url: "https://instagram.com/prakriti_msit",
  },
  {
    label: "Prakriti MSIT on LinkedIn",
    icon: FaLinkedinIn,
    url: "https://linkedin.com/company/prakritimsit/",
  },
] as const;

const FOOTER_LINKS = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Team", id: "team" },
  { label: "Events", id: "events" },
  { label: "Highlights", id: "last-year" },
  { label: "Sponsors", id: "sponsors" },
  { label: "Contact", id: "contact" },
] as const;

const SiteFooter: FC = () => {
  const pathname = usePathname();
  const router = useRouter();

  const handleLink = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    if (pathname !== "/") {
      router.push(`/#${id}`);
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 80);
      return;
    }
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="relative bg-[linear-gradient(180deg,#130504_0%,#0c0302_100%)] text-[#e6d2ae] pt-14 pb-12 overflow-x-clip">
      <div className="enva-site-grain" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col items-center text-center">
        <SiteMarqueeDivider className="mb-12" />

        {/* Closing Wordmark */}
        <div className="flex flex-col items-center mb-7">
          <SitePrakritiEmblem className="w-9 h-9 text-[#f0d295] mb-3" />
          <p className="enva-site-display text-3xl sm:text-4xl font-bold tracking-[0.06em] text-[#f3dfb8] enva-site-section-title">
            ENVA &rsquo;27
          </p>
          <p className="enva-site-classic text-[0.66rem] uppercase tracking-[0.3em] text-[#d7b06e]/88 mt-2">
            Prakriti MSIT &middot; The Annual College Fest
          </p>
        </div>

        {/* Footer Quick Navigation */}
        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 mb-9 max-w-2xl"
        >
          {FOOTER_LINKS.map((item) => (
            <a
              key={item.id}
              href={`/#${item.id}`}
              onClick={(e) => handleLink(e, item.id)}
              className="enva-site-classic text-[0.68rem] uppercase tracking-[0.2em] text-[#e6d2ae]/78 hover:text-[#f7e5c2] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Social Medallions */}
        <div className="flex items-center justify-center gap-4 mb-9">
          {SOCIALS.map(({ label, icon: Icon, url }) => (
            <a
              key={url}
              href={url}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="w-11 h-11 rounded-full border border-[#d7b06e]/48 bg-[#1e0a08]/90 text-[#f0d295] flex items-center justify-center transition-all duration-250 hover:-translate-y-0.5 hover:border-[#f0d295] hover:bg-[#5c1313] hover:text-[#fff3d6] hover:shadow-[0_0_20px_-4px_rgba(233,169,79,0.42)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f0d295]"
            >
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </div>

        {/* Copyright */}
        <div className="w-full pt-6 border-t border-[#dfc28d]/18 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#e6d2ae]/72 enva-site-body">
          <p>&copy; 2027 ENVA &middot; Prakriti MSIT</p>
          <p>
            Crafted with{" "}
            <span className="text-[#c9413a]" aria-label="love">
              &hearts;
            </span>{" "}
            by Team Prakriti
          </p>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;
