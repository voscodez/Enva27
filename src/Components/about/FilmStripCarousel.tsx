"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type FC,
  type KeyboardEvent,
  type PointerEvent,
  type TransitionEvent,
} from "react";

const TOTAL_IMAGES = 15;
const CLONE_COUNT = 2;
const AUTO_INTERVAL_MS = 3800;
const RESUME_DELAY_MS = 7000;
const SPROCKET_COUNT = 12;

interface ReelImage {
  src: string;
  frameNumber: number;
  label: string;
}

const REEL_IMAGES: readonly ReelImage[] = Array.from(
  { length: TOTAL_IMAGES },
  (_, index) => {
    const num = index + 1;
    return {
      src: `/About/image${num}.jpg`,
      frameNumber: num,
      label: `ENVA fest moment ${String(num).padStart(2, "0")} of ${TOTAL_IMAGES}`,
    };
  }
);

function padFrame(num: number): string {
  return String(num).padStart(2, "0");
}

function getRealIndex(trackIndex: number): number {
  return ((trackIndex - CLONE_COUNT) % TOTAL_IMAGES + TOTAL_IMAGES) % TOTAL_IMAGES;
}

interface SlideTrackItem {
  key: string;
  image: ReelImage;
  trackIdx: number;
}

const FilmStripCarousel: FC = () => {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const pointerStartXRef = useRef<number | null>(null);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lightboxTriggerRef = useRef<HTMLElement | null>(null);

  const [viewportWidth, setViewportWidth] = useState(0);
  const [trackIndex, setTrackIndex] = useState(CLONE_COUNT);
  const [withTransition, setWithTransition] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [isTemporarilyPaused, setIsTemporarilyPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Build cloned film-strip track for seamless infinite looping
  const trackItems: readonly SlideTrackItem[] = useMemo(() => {
    const startClones = REEL_IMAGES.slice(-CLONE_COUNT).map((image, i) => ({
      key: `clone-start-${i}`,
      image,
      trackIdx: i,
    }));
    const realSlides = REEL_IMAGES.map((image, i) => ({
      key: `real-${image.frameNumber}`,
      image,
      trackIdx: CLONE_COUNT + i,
    }));
    const endClones = REEL_IMAGES.slice(0, CLONE_COUNT).map((image, i) => ({
      key: `clone-end-${i}`,
      image,
      trackIdx: CLONE_COUNT + TOTAL_IMAGES + i,
    }));
    return [...startClones, ...realSlides, ...endClones];
  }, []);

  // Respect prefers-reduced-motion
  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener?.("change", sync);
    return () => mq.removeEventListener?.("change", sync);
  }, []);

  // Measure carousel viewport accurately across resizes
  useEffect(() => {
    const node = viewportRef.current;
    if (!node) return;

    const measure = () => {
      setViewportWidth(node.getBoundingClientRect().width);
    };
    measure();

    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(measure);
      observer.observe(node);
      return () => observer.disconnect();
    }

    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // Clean up pending timers on unmount
  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  // Slide geometry: keeps active frame centered with subtle peeks of neighboring frames
  const slideWidth = useMemo(() => {
    if (!viewportWidth) return 0;
    const fraction = viewportWidth < 520 ? 0.86 : viewportWidth < 900 ? 0.78 : 0.76;
    return Math.round(viewportWidth * fraction);
  }, [viewportWidth]);

  const translateX = useMemo(() => {
    if (!viewportWidth || !slideWidth) return 0;
    return (viewportWidth - slideWidth) / 2 - trackIndex * slideWidth;
  }, [viewportWidth, slideWidth, trackIndex]);

  const activeRealIndex = getRealIndex(trackIndex);

  const scheduleAutoResume = useCallback(() => {
    setIsTemporarilyPaused(true);
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      setIsTemporarilyPaused(false);
    }, RESUME_DELAY_MS);
  }, []);

  const step = useCallback(
    (delta: number, isManual = true) => {
      if (prefersReducedMotion) {
        setWithTransition(false);
        setTrackIndex(
          (prev) =>
            CLONE_COUNT +
            (((getRealIndex(prev) + delta) % TOTAL_IMAGES) + TOTAL_IMAGES) %
              TOTAL_IMAGES
        );
      } else {
        setWithTransition(true);
        setTrackIndex((prev) => {
          // Guard against drifting past clone buffer during rapid clicks
          if (
            (delta > 0 && prev >= CLONE_COUNT + TOTAL_IMAGES) ||
            (delta < 0 && prev < CLONE_COUNT)
          ) {
            return prev;
          }
          return prev + delta;
        });
      }
      if (isManual) scheduleAutoResume();
    },
    [prefersReducedMotion, scheduleAutoResume]
  );

  // Snap back invisibly from clones to matching real slides after CSS transition ends
  const handleTrackTransitionEnd = useCallback(
    (event: TransitionEvent<HTMLDivElement>) => {
      if (
        event.target !== event.currentTarget ||
        event.propertyName !== "transform"
      ) {
        return;
      }
      if (trackIndex >= CLONE_COUNT + TOTAL_IMAGES) {
        setWithTransition(false);
        setTrackIndex((prev) => prev - TOTAL_IMAGES);
      } else if (trackIndex < CLONE_COUNT) {
        setWithTransition(false);
        setTrackIndex((prev) => prev + TOTAL_IMAGES);
      }
    },
    [trackIndex]
  );

  // Fallback snap if transitionend is skipped (e.g. backgrounded tab)
  useEffect(() => {
    if (prefersReducedMotion) return;
    if (trackIndex < CLONE_COUNT + TOTAL_IMAGES && trackIndex >= CLONE_COUNT) {
      return;
    }
    const timer = setTimeout(() => {
      setWithTransition(false);
      setTrackIndex((prev) =>
        prev >= CLONE_COUNT + TOTAL_IMAGES
          ? prev - TOTAL_IMAGES
          : prev < CLONE_COUNT
          ? prev + TOTAL_IMAGES
          : prev
      );
    }, 640);
    return () => clearTimeout(timer);
  }, [trackIndex, prefersReducedMotion]);

  // Re-enable smooth transition on the next frame after an instant clone snap
  useEffect(() => {
    if (withTransition || prefersReducedMotion) return;
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => setWithTransition(true));
    });
    return () => {
      cancelAnimationFrame(raf1);
      if (raf2) cancelAnimationFrame(raf2);
    };
  }, [withTransition, prefersReducedMotion]);

  // Auto-advance reel unless paused, hovered, focused, reduced motion, or lightbox open
  const isAutoPlaying =
    !isUserPaused &&
    !isTemporarilyPaused &&
    !isHovered &&
    !isFocused &&
    !prefersReducedMotion &&
    lightboxIndex === null;

  useEffect(() => {
    if (!isAutoPlaying || !slideWidth) return;
    const timer = setInterval(() => {
      step(1, false);
    }, AUTO_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isAutoPlaying, slideWidth, step]);

  // Keyboard navigation on carousel region
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1, true);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1, true);
    }
  };

  // Pointer swipe support for touch & trackpad dragging
  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    pointerStartXRef.current = event.clientX;
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (pointerStartXRef.current === null) return;
    const deltaX = event.clientX - pointerStartXRef.current;
    pointerStartXRef.current = null;
    if (Math.abs(deltaX) > 42) {
      step(deltaX < 0 ? 1 : -1, true);
    }
  };

  const openLightbox = (realIdx: number) => {
    lightboxTriggerRef.current = document.activeElement as HTMLElement | null;
    setLightboxIndex(realIdx);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    requestAnimationFrame(() => lightboxTriggerRef.current?.focus());
  }, []);

  // Lightbox keyboard handling and body scroll lock
  useEffect(() => {
    if (lightboxIndex === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % TOTAL_IMAGES
        );
      } else if (event.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + TOTAL_IMAGES) % TOTAL_IMAGES
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIndex, closeLightbox]);

  const progressPercent = ((activeRealIndex + 1) / TOTAL_IMAGES) * 100;

  return (
    <div
      className="relative w-full select-none"
      role="region"
      aria-roledescription="carousel"
      aria-label="ENVA fest photo archive"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsFocused(false);
        }
      }}
    >
      {/* Projector reel header strip */}
      <div className="flex items-center justify-between px-1 sm:px-2 mb-3 text-[0.68rem] sm:text-xs uppercase tracking-[0.24em] text-[#d7b06e]/90 enva27-font-classic">
        <span className="inline-flex items-center gap-2">
          <span
            className={`inline-block w-1.5 h-1.5 rounded-full ${
              isAutoPlaying
                ? "bg-[#e9a94f] shadow-[0_0_8px_#e9a94f]"
                : "bg-[#9c7847]"
            }`}
            aria-hidden="true"
          />
          <span>Fest Reel · 35mm</span>
        </span>
        <span className="tabular-nums text-[#f3dfb8]/90">
          Frame {padFrame(activeRealIndex + 1)} / {TOTAL_IMAGES}
        </span>
      </div>

      {/* Celluloid film strip rail */}
      <div className="relative enva27-film-rail rounded-sm overflow-hidden">
        <div
          ref={viewportRef}
          className="relative w-full overflow-hidden touch-pan-y cursor-grab active:cursor-grabbing"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            pointerStartXRef.current = null;
          }}
        >
          <div
            className="flex will-change-transform"
            style={{
              transform: `translate3d(${translateX}px, 0, 0)`,
              transition:
                withTransition && !prefersReducedMotion
                  ? "transform 560ms cubic-bezier(0.22, 1, 0.36, 1)"
                  : "none",
            }}
            onTransitionEnd={handleTrackTransitionEnd}
          >
            {trackItems.map(({ key, image, trackIdx }) => {
              const isActive = trackIdx === trackIndex;
              const isClone =
                trackIdx < CLONE_COUNT || trackIdx >= CLONE_COUNT + TOTAL_IMAGES;
              const realIdx = getRealIndex(trackIdx);

              return (
                <div
                  key={key}
                  className="shrink-0 flex flex-col justify-between py-2.5 sm:py-3 px-1.5 sm:px-2"
                  style={{ width: slideWidth ? `${slideWidth}px` : "78%" }}
                  aria-hidden={!isActive || isClone}
                >
                  {/* Top sprocket row */}
                  <div className="flex items-center justify-between px-1 pb-2">
                    <div className="flex-1 flex justify-around gap-1.5">
                      {Array.from({ length: SPROCKET_COUNT }, (_, holeIdx) => (
                        <span
                          key={`${key}-t-${holeIdx}`}
                          className="enva27-sprocket block w-[4.5%] h-2.5 sm:h-3 rounded-[2px]"
                        />
                      ))}
                    </div>
                  </div>

                  {/* Frame border + photo (exact 4:3 matching 1000x750 source images) */}
                  <button
                    type="button"
                    tabIndex={isActive && !isClone ? 0 : -1}
                    onClick={() => {
                      if (isActive) {
                        openLightbox(realIdx);
                      } else {
                        step(trackIdx > trackIndex ? 1 : -1, true);
                      }
                    }}
                    aria-label={
                      isActive
                        ? `Enlarge ${image.label}`
                        : `View ${image.label}`
                    }
                    className={`group relative block w-full aspect-[4/3] overflow-hidden rounded-[3px] border transition-all duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f0d295] ${
                      isActive
                        ? "border-[#e8c88c]/85 shadow-[0_12px_28px_-10px_rgba(0,0,0,0.85),0_0_24px_-8px_rgba(233,169,79,0.32)] cursor-zoom-in"
                        : "border-[#9c7335]/40 opacity-65 brightness-[0.72] sepia-[0.22] cursor-pointer hover:opacity-85"
                    }`}
                  >
                    <img
                      src={image.src}
                      alt={isClone ? "" : image.label}
                      loading={Math.abs(trackIdx - trackIndex) <= 2 ? "eager" : "lazy"}
                      decoding="async"
                      draggable={false}
                      className={`w-full h-full object-cover transition-transform duration-500 ${
                        isActive ? "group-hover:scale-[1.03]" : ""
                      }`}
                    />
                    {/* Subtle film edge vignette preserving natural subject tones */}
                    <span
                      className="pointer-events-none absolute inset-0 shadow-[inset_0_0_30px_rgba(18,6,4,0.32)]"
                      aria-hidden="true"
                    />
                    {isActive && (
                      <span
                        className="pointer-events-none absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-sm border border-[#e8c88c]/55 bg-[#160705]/75 px-2 py-0.5 text-[0.62rem] uppercase tracking-[0.18em] text-[#f3dfb8] opacity-0 backdrop-blur-xs transition-opacity duration-300 group-hover:opacity-100 enva27-font-classic"
                        aria-hidden="true"
                      >
                        View
                      </span>
                    )}
                  </button>

                  {/* Bottom film edge markings + sprocket row */}
                  <div className="pt-2 px-1">
                    <div className="flex items-center justify-between text-[0.55rem] tracking-[0.26em] text-[#d7b06e]/55 pb-1.5 enva27-font-classic tabular-nums">
                      <span>ENVA</span>
                      <span>{padFrame(image.frameNumber)}A</span>
                      <span>35MM</span>
                    </div>
                    <div className="flex justify-around gap-1.5">
                      {Array.from({ length: SPROCKET_COUNT }, (_, holeIdx) => (
                        <span
                          key={`${key}-b-${holeIdx}`}
                          className="enva27-sprocket block w-[4.5%] h-2.5 sm:h-3 rounded-[2px]"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Soft espresso theatre edge fades */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-16 bg-gradient-to-r from-[#1a0806] via-[#1a0806]/70 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-16 bg-gradient-to-l from-[#1a0806] via-[#1a0806]/70 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Bottom ticket-stub control bar */}
      <div className="mt-5 flex items-center justify-between gap-4 px-1">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => step(-1, true)}
            aria-label="Previous fest photograph"
            className="enva27-ticket-btn w-11 h-9 rounded-[3px] inline-flex items-center justify-center cursor-pointer"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => step(1, true)}
            aria-label="Next fest photograph"
            className="enva27-ticket-btn w-11 h-9 rounded-[3px] inline-flex items-center justify-center cursor-pointer"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>

        {/* Sleek antique-gold film progress bar */}
        <div
          className="flex-1 h-[2px] bg-[#d7b06e]/20 relative overflow-hidden rounded-full"
          aria-hidden="true"
        >
          <div
            className="h-full bg-gradient-to-r from-[#b08643] via-[#f0d295] to-[#e9a94f] transition-all duration-500 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Play / Pause toggle for accessibility */}
        <button
          type="button"
          onClick={() => setIsUserPaused((prev) => !prev)}
          aria-pressed={isUserPaused}
          aria-label={isUserPaused ? "Resume reel autoplay" : "Pause reel autoplay"}
          className="inline-flex items-center gap-1.5 rounded-[3px] border border-[#d7b06e]/40 bg-[#1e0a08]/80 px-3 h-9 text-[0.65rem] uppercase tracking-[0.2em] text-[#e6d2ae] hover:border-[#f0d295]/80 hover:text-[#fff2d6] transition-colors cursor-pointer enva27-font-classic focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f0d295]"
        >
          {isUserPaused ? (
            <>
              <svg width="10" height="10" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                <path d="M2.5 1.5l8 4.5-8 4.5V1.5z" />
              </svg>
              <span>Play</span>
            </>
          ) : (
            <>
              <svg width="10" height="10" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                <rect x="2" y="1.5" width="3" height="9" rx="0.6" />
                <rect x="7" y="1.5" width="3" height="9" rx="0.6" />
              </svg>
              <span>Pause</span>
            </>
          )}
        </button>
      </div>

      {/* Vintage Screening Lightbox Modal */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[1000] flex items-center justify-center bg-[#090302]/92 p-4 sm:p-8 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`ENVA fest photograph ${lightboxIndex + 1} of ${TOTAL_IMAGES}`}
          onClick={closeLightbox}
        >
          <div
            className="enva27-lightbox-panel relative w-full max-w-4xl border border-[#d7b06e]/55 bg-[#180706] p-3 sm:p-5 rounded-sm shadow-[0_32px_90px_rgba(0,0,0,0.95)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3 text-xs uppercase tracking-[0.22em] text-[#d7b06e] enva27-font-classic">
              <span className="tabular-nums">
                Reel Archive · Frame {padFrame(lightboxIndex + 1)} / {TOTAL_IMAGES}
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close photograph viewer"
                className="inline-flex items-center justify-center w-8 h-8 border border-[#d7b06e]/45 text-[#f3dfb8] hover:border-[#f0d295] hover:bg-[#5c1313] rounded-xs transition-colors cursor-pointer"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] border border-[#e8c88c]/45 bg-[#0c0302]">
              <img
                src={REEL_IMAGES[lightboxIndex].src}
                alt={REEL_IMAGES[lightboxIndex].label}
                className="w-full h-full object-contain"
              />
            </div>

            <div className="mt-4 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((prev) =>
                    prev === null ? null : (prev - 1 + TOTAL_IMAGES) % TOTAL_IMAGES
                  )
                }
                aria-label="Previous photograph"
                className="enva27-ticket-btn px-5 h-9 rounded-[3px] text-xs uppercase tracking-[0.2em] enva27-font-classic cursor-pointer"
              >
                Prev
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((prev) =>
                    prev === null ? null : (prev + 1) % TOTAL_IMAGES
                  )
                }
                aria-label="Next photograph"
                className="enva27-ticket-btn px-5 h-9 rounded-[3px] text-xs uppercase tracking-[0.2em] enva27-font-classic cursor-pointer"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FilmStripCarousel;
