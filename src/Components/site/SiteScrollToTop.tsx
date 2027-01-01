"use client";

import { useEffect, useState, type FC } from "react";

const SiteScrollToTop: FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll to top"
      className={`fixed bottom-6 right-6 z-50 w-11 h-11 rounded-full border border-[#d7b06e]/70 bg-[linear-gradient(180deg,#6e1716_0%,#420a0a_100%)] text-[#f3dfb8] shadow-[0_8px_22px_rgba(0,0,0,0.65)] flex items-center justify-center transition-all duration-300 cursor-pointer hover:border-[#f0d295] hover:-translate-y-0.5 hover:shadow-[0_0_22px_-4px_rgba(233,169,79,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f0d295] ${
        visible ? "opacity-100 scale-100" : "opacity-0 scale-90 pointer-events-none"
      }`}
    >
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  );
};

export default SiteScrollToTop;
