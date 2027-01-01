"use client";

import { useEffect, useState, type FC, type ReactNode } from "react";
import { ensureEnvaFonts } from "../theme/fonts";
import VideoIntro from "./VideoIntro";
import Navbar from "./Navbar";
import ScrollToTop from "./ScroolToTop";

interface AppShellProps {
  children: ReactNode;
}

const AppShell: FC<AppShellProps> = ({ children }) => {
  const [showVideo, setShowVideo] = useState(true);

  useEffect(() => {
    ensureEnvaFonts();
  }, []);

  return (
    <div className="bg-[#080808] min-h-screen w-full text-[#e6d2ae]">
      {showVideo && <VideoIntro onComplete={() => setShowVideo(false)} />}

      <Navbar />
      <ScrollToTop />

      {children}
    </div>
  );
};

export default AppShell;
