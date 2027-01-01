"use client";

import { useRef, useEffect, useState, useCallback, type FC } from "react";
import CarouselSlide from "./CarouselSlide";

const images: string[] = Array.from(
  { length: 15 },
  (_, i) => `/About/image${i + 1}.jpg`
);

const Carousel: FC = () => {
  const autoSlideTimer = 2500;
  const pauseAutoSlideTimer = 5500;

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const resumeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scrollTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastScrollLeft = useRef(0);
  const [slideWidth, setSlideWidth] = useState(0);

  const slides = [
    <CarouselSlide key="clone-start-2" image={images[images.length - 2]} />,
    <CarouselSlide key="clone-start-1" image={images[images.length - 1]} />,
    ...images.map((img, i) => <CarouselSlide key={i} image={img} />),
    <CarouselSlide key="clone-end-1" image={images[0]} />,
    <CarouselSlide key="clone-end-2" image={images[1]} />,
    <CarouselSlide key="clone-end-3" image={images[2]} />,
  ];

  useEffect(() => {
    const updateWidth = () => {
      const firstSlide = scrollRef.current?.children[0] as HTMLElement | undefined;
      if (firstSlide) {
        setSlideWidth(firstSlide.offsetWidth);
      }
    };
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  const scrollOne = useCallback(
    (direction: "next" | "prev" = "next") => {
      if (!scrollRef.current || !slideWidth) return;
      const container = scrollRef.current;
      const delta = direction === "next" ? slideWidth : -slideWidth;
      const target = container.scrollLeft + delta;

      container.scrollTo({ left: target, behavior: "smooth" });

      const firstRealIndex = 2;
      const lastRealIndex = images.length + 1;

      const checkScroll = () => {
        const index = container.scrollLeft / slideWidth;
        if (Math.abs(container.scrollLeft - target) < 1) {
          container.style.scrollBehavior = "auto";
          if (direction === "next" && index >= lastRealIndex + 0.5) {
            container.scrollLeft = firstRealIndex * slideWidth;
          } else if (direction === "prev" && index <= firstRealIndex - 0.5) {
            container.scrollLeft = lastRealIndex * slideWidth;
          }
          container.style.scrollBehavior = "smooth";
        } else {
          requestAnimationFrame(checkScroll);
        }
      };
      requestAnimationFrame(checkScroll);
    },
    [slideWidth]
  );

  const stopAutoScroll = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const startAutoScroll = useCallback(() => {
    if (intervalRef.current) return;
    intervalRef.current = setInterval(() => scrollOne("next"), autoSlideTimer);
  }, [scrollOne]);

  const pauseAutoScroll = useCallback(() => {
    stopAutoScroll();
    if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
    resumeTimeoutRef.current = setTimeout(startAutoScroll, pauseAutoSlideTimer);
  }, [startAutoScroll, stopAutoScroll]);

  const next = () => {
    scrollOne("next");
    pauseAutoScroll();
  };

  const prev = () => {
    scrollOne("prev");
    pauseAutoScroll();
  };

  const handleScroll = () => {
    if (!scrollRef.current || !slideWidth) return;
    const container = scrollRef.current;

    if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    scrollTimeout.current = setTimeout(() => {
      const index = container.scrollLeft / slideWidth;
      const firstRealIndex = 2;
      const lastRealIndex = images.length + 1;

      const goingForward = container.scrollLeft > lastScrollLeft.current;
      lastScrollLeft.current = container.scrollLeft;

      container.style.scrollBehavior = "auto";

      if (goingForward && index >= lastRealIndex + 0.5) {
        container.scrollLeft = firstRealIndex * slideWidth;
      } else if (!goingForward && index <= firstRealIndex - 0.5) {
        container.scrollLeft = lastRealIndex * slideWidth;
      }

      container.style.scrollBehavior = "smooth";
    }, 20);
  };

  useEffect(() => {
    if (scrollRef.current && slideWidth) {
      scrollRef.current.scrollLeft = 2 * slideWidth;
      startAutoScroll();
    }
    return stopAutoScroll;
  }, [slideWidth, startAutoScroll, stopAutoScroll]);

  return (
    <div className="relative w-full">
      <div
        ref={scrollRef}
        className="h-64 sm:h-80 md:h-96 flex overflow-x-auto scroll-smooth snap-x snap-mandatory hide-scroll mask-x-from-85% mask-x-to-95%"
        style={{ scrollbarWidth: "none" }}
        onScroll={handleScroll}
        onMouseEnter={stopAutoScroll}
        onMouseLeave={startAutoScroll}
      >
        {slides}
      </div>

      <div className="flex justify-center gap-4 pt-4 font-bold text-lg">
        <button
          type="button"
          className="size-8 leading-none bg-[#d4af37] text-[#010101] rounded-sm hover:bg-transparent hover:border-2 hover:border-[#d4af37] hover:text-[#d4af37] active:bg-transparent active:border-2 active:border-[#d4af37] active:text-[#d4af37]"
          onClick={prev}
        >
          <i className="fa-solid fa-angle-left" />
        </button>
        <button
          type="button"
          className="size-8 leading-none bg-[#d4af37] text-[#010101] rounded-sm hover:bg-transparent hover:border-2 hover:border-[#d4af37] hover:text-[#d4af37] active:bg-transparent active:border-2 active:border-[#d4af37] active:text-[#d4af37]"
          onClick={next}
        >
          <i className="fa-solid fa-angle-right" />
        </button>
      </div>
    </div>
  );
};

export default Carousel;
