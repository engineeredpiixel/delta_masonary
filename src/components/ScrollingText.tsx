"use client";

import { useEffect, useRef } from "react";

export default function ScrollingText({ theme = "light" }: { theme?: "light" | "dark" }) {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let offset = 0;
    const speed = 1.5; // pixels per frame
    let raf: number;

    const scroll = () => {
      offset -= speed;
      // Reset when first half has scrolled out
      if (Math.abs(offset) >= track.scrollWidth / 2) {
        offset = 0;
      }
      track.style.transform = `translateX(${offset}px)`;
      raf = requestAnimationFrame(scroll);
    };

    raf = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(raf);
  }, []);

  const words = ["INSPECT", "RESTORE", "REBUILD", "CRAFTSMANSHIP"];
  // Double for seamless loop
  const repeated = [...words, ...words, ...words, ...words, ...words, ...words, ...words, ...words];

  const isDark = theme === "dark";

  return (
    <section className={`${isDark ? 'bg-[#111111] py-6 sm:py-8' : 'bg-white py-10'} overflow-hidden`}>
      <div
        ref={trackRef}
        className="flex items-center whitespace-nowrap"
        style={{ willChange: "transform" }}
      >
        {repeated.map((word, i) => (
          <span key={i} className="flex items-center shrink-0">
            <span className={`text-4xl sm:text-5xl lg:text-7xl font-black uppercase tracking-wider ${isDark ? 'text-white' : 'text-gray-200'} select-none px-4`}>
              {word}
            </span>
            <span className={`${isDark ? 'text-[#F4511E]' : 'text-gray-300'} text-3xl font-light select-none px-2`}>—</span>
          </span>
        ))}
      </div>
    </section>
  );
}
