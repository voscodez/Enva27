"use client";

import { useCallback, useEffect, useRef, useState, type FC } from "react";

interface SiteVideoIntroProps {
  onComplete: () => void;
}

const SiteVideoIntro: FC<SiteVideoIntroProps> = ({ onComplete }) => {
  const [isHidden, setIsHidden] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const finishedRef = useRef(false);

  const finishIntro = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setIsHidden(true);
    setTimeout(() => {
      onComplete();
    }, 850);
  }, [onComplete]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.playbackRate = 4.0;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => finishIntro());
    }
  }, [finishIntro]);

  return (
    <div
      className={`fixed inset-0 w-full h-full bg-[#080808] z-[9999] overflow-hidden transition-opacity duration-[800ms] ${
        isHidden ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      aria-label="ENVA '27 opening intro"
    >
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        onEnded={finishIntro}
        onError={finishIntro}
        className="absolute inset-0 block w-full h-full object-cover"
      >
        <source src="/video.mp4" type="video/mp4" />
      </video>
    </div>
  );
};

export default SiteVideoIntro;
