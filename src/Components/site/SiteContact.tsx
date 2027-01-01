"use client";

import type { FC } from "react";
import {
  SiteFrameCorners,
  SiteMarqueeDivider,
  SiteSectionHeader,
} from "../../theme/SiteDecor";
import { useReveal } from "../../theme/useReveal";

const CONTACTS = [
  { name: "Arnav", display: "+91 93153 18792", href: "tel:+919315318792" },
  { name: "Jeevansh", display: "+91 80764 22504", href: "tel:+918076422504" },
  { name: "Nipun", display: "+91 72919 45251", href: "tel:+917291945251" },
] as const;

const SiteContact: FC = () => {
  const { ref, isVisible } = useReveal<HTMLDivElement>(0.1);

  return (
    <div className="enva-site-velvet-canvas w-full">
      <div className="enva-site-grain" aria-hidden="true" />
      <div className="enva-site-dust" aria-hidden="true" />

      <div
        ref={ref}
        className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-20 sm:pb-24 pt-2"
      >
        <SiteMarqueeDivider className="mb-14 sm:mb-16 md:mb-20" />

        <div className="enva-site-reveal" data-visible={isVisible}>
          <SiteSectionHeader
            eyebrow="Get in Touch"
            title="Contact Us"
            subtitle="Reach out to the organising team for queries or partnerships."
          />
        </div>

        {/* Three antique playbill info cards */}
        <div
          className="enva-site-reveal grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7 mb-12 sm:mb-14"
          data-visible={isVisible}
          style={{ transitionDelay: "120ms" }}
        >
          {/* Address */}
          <div className="enva-site-card rounded-[4px] p-7 text-center flex flex-col items-center">
            <SiteFrameCorners />
            <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-full border border-[#d7b06e]/45 bg-[#2a0e0b]/90 text-[#f0d295]">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
            </div>
            <h3 className="enva-site-classic text-xs uppercase tracking-[0.24em] text-[#d7b06e] mb-3">
              Address
            </h3>
            <p className="enva-site-body text-[0.95rem] leading-[1.78] text-[#efe0c6]/88">
              Maharaja Surajmal Institute of Technology
              <br />
              C-4 Market, Janakpuri
              <br />
              New Delhi &ndash; 110058
            </p>
          </div>

          {/* Phone */}
          <div className="enva-site-card rounded-[4px] p-7 text-center flex flex-col items-center">
            <SiteFrameCorners />
            <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-full border border-[#d7b06e]/45 bg-[#2a0e0b]/90 text-[#f0d295]">
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.8 2.1z" />
              </svg>
            </div>
            <h3 className="enva-site-classic text-xs uppercase tracking-[0.24em] text-[#d7b06e] mb-3">
              Phone
            </h3>
            <ul className="space-y-2 enva-site-body text-[0.95rem] text-[#efe0c6]/88">
              {CONTACTS.map((person) => (
                <li key={person.name}>
                  <span className="text-[#d7b06e]/90">{person.name}: </span>
                  <a
                    href={person.href}
                    className="hover:text-[#fff2d6] underline-offset-4 hover:underline transition-colors"
                  >
                    {person.display}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Email */}
          <div className="enva-site-card rounded-[4px] p-7 text-center flex flex-col items-center">
            <SiteFrameCorners />
            <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-full border border-[#d7b06e]/45 bg-[#2a0e0b]/90 text-[#f0d295]">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 7l9 6 9-6" />
              </svg>
            </div>
            <h3 className="enva-site-classic text-xs uppercase tracking-[0.24em] text-[#d7b06e] mb-3">
              Email
            </h3>
            <a
              href="mailto:prakriti@msit.in"
              className="enva-site-body text-base sm:text-lg text-[#f3dfb8] hover:text-[#fff2d6] underline-offset-4 hover:underline transition-colors"
            >
              prakriti@msit.in
            </a>
            <p className="enva-site-italic italic text-sm text-[#e6d2ae]/72 mt-2">
              Official fest desk &middot; Prakriti MSIT
            </p>
          </div>
        </div>

        {/* Framed Location Map */}
        <div
          className="enva-site-reveal enva-site-map-wrap enva-site-panel rounded-[4px] p-3 sm:p-4"
          data-visible={isVisible}
          style={{ transitionDelay: "200ms" }}
        >
          <SiteFrameCorners />
          <div className="flex items-center justify-between px-2 pb-2.5 text-[0.65rem] uppercase tracking-[0.24em] text-[#d7b06e] enva-site-classic">
            <span>Venue Map</span>
            <span>Janakpuri, New Delhi</span>
          </div>
          <div className="w-full h-[320px] sm:h-[380px] md:h-[420px] rounded-[2px] overflow-hidden border border-[#d7b06e]/35 bg-[#120504]">
            <iframe
              title="MSIT Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14009.306659542025!2d77.07144267529609!3d28.631577780964915!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d03c97d5b5cf5%3A0x916e94e381d6faaf!2sMaharaja%20Surajmal%20Institute%20Of%20Technology!5e0!3m2!1sen!2sin!4v1674456145634!5m2!1sen!2sin"
              className="enva-site-map w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SiteContact;
