"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function HeroSection() {
  const [visible, setVisible] = useState(false);
  const [autoDetonate, setAutoDetonate] = useState(true);
  const [isExploded, setIsExploded] = useState(false);

  // Global Page Visibility trigger
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  // Omni-Monolith Auto-Detonation Loop
  useEffect(() => {
    if (!autoDetonate) return;
    const interval = setInterval(() => {
      setIsExploded((prev) => !prev);
    }, 4000);
    return () => clearInterval(interval);
  }, [autoDetonate]);

  const handleMonolithEnter = () => {
    setAutoDetonate(false);
    setIsExploded(true);
  };

  const handleMonolithLeave = () => {
    setIsExploded(false);
    setTimeout(() => setAutoDetonate(true), 3000);
  };

  return (
    <section className="relative w-full min-h-[100svh] overflow-hidden -mt-20 pt-20 flex flex-col justify-center pb-0 bg-[#0a0a0a]">

      {/* ── AMBIENT BACKGROUND GLOW ── */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        <div className="w-[400px] h-[400px] sm:w-[800px] sm:h-[800px] bg-[#b8960c]/10 rounded-full blur-[100px] sm:blur-[120px] opacity-60" />
      </div>

      {/* ── DARK TUNGSTEN ARCHITECTURAL TEXTURE OVERLAY ── */}
      <Image
        src="/hero-masonry-v3.png"
        alt="Delta Masonry ambient background texture"
        fill
        className="object-cover object-center brightness-[0.1] opacity-60 mix-blend-overlay"
        priority
        unoptimized
      />

      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/90 via-transparent to-[#0a0a0a]/70 pointer-events-none" />

      {/* ── CONTENT (sits above ambient void & overlay) ── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 flex flex-col lg:flex-row items-center justify-between min-h-[100svh] py-24 gap-12 lg:gap-8">

        {/* LEFT: ULTRA-LUXURY TYPOGRAPHY MATRIX */}
        <div className="w-full lg:max-w-[48%] xl:max-w-[50%] flex-shrink-0 z-20 pt-10 sm:pt-0">

          {/* Eyebrow */}
          <div className={`flex items-center gap-3 mb-6 transition-all duration-[1s] delay-100 ease-[0.25,1,0.5,1] ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
            <div className="h-[2px] w-12 bg-gradient-to-r from-[#F9A825] to-transparent" />
            <span className="text-[#F9A825] text-[10px] sm:text-xs font-black tracking-[0.35em] uppercase drop-shadow-[0_2px_5px_rgba(249,168,37,0.5)]">
              The Pinnacle of Masonry
            </span>
          </div>

          {/* Headline */}
          <h1 className={`text-white text-[3rem] sm:text-6xl lg:text-[4.5rem] xl:text-[5.5rem] leading-[1.0] font-black mb-8 transition-all duration-[1s] delay-200 ease-[0.25,1,0.5,1] tracking-tight drop-shadow-[0_15px_25px_rgba(0,0,0,1)] ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>
            Architectural Elegance.<br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-gray-500 drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)] filter">Forged in </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F9A825] to-[#D4A017] drop-shadow-[0_4px_10px_rgba(249,168,37,0.3)] filter">Stone.</span>
          </h1>

          {/* Description */}
          <p className={`text-gray-400 text-[15px] sm:text-lg leading-[1.8] font-medium mb-12 max-w-[450px] lg:max-w-[500px] transition-all duration-[1s] delay-300 ease-[0.25,1,0.5,1] border-l-2 border-white/10 pl-5 sm:pl-6 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            We don&apos;t just build walls. We construct generational legacies. Experience Chicago&apos;s ultimate echelon of masonry, bespoke tuckpointing, and elite structural engineering.
          </p>

          {/* Dual CTA */}
          <div className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-5 transition-all duration-[1s] delay-[400ms] ease-[0.25,1,0.5,1] ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <Link href="#" className="group relative flex items-center justify-center gap-3 bg-white text-[#0a0a0a] hover:bg-[#F9A825] font-black text-xs sm:text-sm uppercase tracking-[0.15em] px-8 sm:px-10 py-5 rounded-sm transition-all duration-500 shadow-[0_15px_30px_rgba(255,255,255,0.15)] hover:shadow-[0_20px_40px_rgba(249,168,37,0.4)] overflow-hidden">
              <span className="relative z-10 transition-transform duration-500 group-hover:-translate-x-2">Explore Masterpieces</span>
              <span className="absolute right-6 opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 z-10">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-[150%] skew-x-[-25deg] group-hover:animate-[shimmer_1.5s_infinite]" />
            </Link>

            <Link href="tel:8477131648" className="group flex flex-col justify-center items-center sm:items-start text-sm text-gray-400 hover:text-white transition-colors duration-500 border border-white/10 sm:border-none p-4 sm:p-0 rounded-sm sm:rounded-none">
              <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.2em] mb-1 opacity-70 group-hover:opacity-100 group-hover:text-[#F9A825] transition-colors">Direct Line</span>
              <span className="text-base sm:text-lg font-black tracking-widest">(847) 713-1648</span>
            </Link>
          </div>
        </div>

        {/* RIGHT: THE EXPLODING ISOMETRIC MONOLITH ENGINE */}
        <div className={`w-full lg:w-[45%] flex justify-center lg:justify-end transition-all duration-[2s] delay-500 ease-[0.25,1,0.5,1] ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-24"}`}>
          {/* Massive 4/5 Aspect Ratio Monolith Container (React controlled detonation) */}
          <div
            className={`relative w-full max-w-[400px] sm:max-w-[480px] lg:max-w-[550px] aspect-[4/5] sm:aspect-[3/4] lg:aspect-[4/5] cursor-crosshair z-30 transition-transform duration-[2s] ease-[0.25,1,0.5,1] hover:scale-[1.03] group ${isExploded ? "is-detonated" : ""}`}
            onMouseEnter={handleMonolithEnter}
            onMouseLeave={handleMonolithLeave}
          >

            {/* 1. THE CORE REVEAL (Back Layer) */}
            <div
              className="absolute inset-0 w-full h-full z-0 transition-all duration-[1.5s] ease-[0.25,1,0.5,1] drop-shadow-[0_45px_100px_rgba(0,0,0,1)]
                      [clip-path:polygon(50%_0%,100%_15%,100%_85%,50%_100%,0%_85%,0%_15%)]
                      group-[.is-detonated]:[clip-path:polygon(0%_0%,100%_0%,100%_100%,50%_100%,0%_100%,0%_0%)]"
            >
              <Image
                src="/hero_monolith_reveal.png"
                alt="Delta Masonry Luxury Estate Reveal"
                fill
                className="object-cover scale-[1.3] group-[.is-detonated]:scale-[1.0] transition-transform duration-[2.5s] ease-[0.25,1,0.5,1] object-center"
                unoptimized
                priority
              />

              {/* Interior depth haze evaporating on hover */}
              <div className="absolute inset-0 bg-black/70 group-[.is-detonated]:bg-black/0 transition-colors duration-[1.5s] pointer-events-none" />

              {/* Cinematic Flash / Ray tracing simulation on explosive hover */}
              <div className="absolute inset-0 bg-white/20 opacity-0 group-[.is-detonated]:opacity-100 group-[.is-detonated]:animate-[pulse_1s_ease-out_forwards] pointer-events-none mix-blend-overlay" />

              {/* Luxurious Lower HUD Title Card */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent pt-24 pb-8 px-8 opacity-0 group-[.is-detonated]:opacity-100 transition-all duration-[1.5s] delay-300 translate-y-12 group-[.is-detonated]:translate-y-0 z-10 flex justify-between items-end">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-1.5 h-1.5 bg-[#F9A825] shadow-[0_0_10px_#F9A825] rounded-full animate-pulse" />
                    <span className="text-white/80 text-[9px] sm:text-[10px] font-black tracking-[0.4em] uppercase">Uncompromising</span>
                  </div>
                  <span className="block text-white text-2xl sm:text-3xl lg:text-4xl font-black leading-[1.1] drop-shadow-2xl tracking-tight">Luxury Stone<br /> Estate</span>
                </div>
                <div className="hidden sm:flex w-14 h-14 bg-white/10 backdrop-blur-lg items-center justify-center rounded-sm border border-white/20 group-[.is-detonated]:hover:bg-[#F9A825] group-[.is-detonated]:hover:border-[#F9A825] transition-colors duration-500 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
                </div>
              </div>
              {/* Ultra-sharp golden border appearing on edges */}
              <div className="absolute inset-0 border-[2px] border-[#F9A825]/0 group-[.is-detonated]:border-[#F9A825]/60 transition-colors duration-[2s] rounded-none pointer-events-none shadow-[inset_0_0_60px_rgba(249,168,37,0.2)]" />
            </div>

            {/* 2. THE 3D SHELL (Exploding Isometric Components) */}

            {/* TOP FACE (Levitates UP and fades) */}
            <div
              className="absolute inset-0 w-full h-full z-30 transition-all duration-[1.2s] ease-[0.25,1,0.5,1] group-[.is-detonated]:-translate-y-[25%] group-[.is-detonated]:scale-110 group-[.is-detonated]:opacity-0 drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)] flex items-center justify-center"
              style={{ clipPath: 'polygon(50% 0%, 100.5% 15%, 50% 30.5%, -0.5% 15%)' }}
            >
              <Image src="/hero_monolith_texture.png" alt="Stone Face Superior" fill className="object-cover brightness-150 contrast-125 saturate-0" unoptimized />
              {/* High-end isometric lighting sheen */}
              <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent mix-blend-overlay pointer-events-none" />
              {/* Flawless deeply-etched central architectural Delta Logo mapping the perspective */}
              <div className="absolute top-[8%] sm:top-[12%] w-full flex justify-center text-[#111] opacity-70 mix-blend-multiply drop-shadow-sm">
                <div style={{ transform: 'scaleY(0.4) scaleX(1.3) rotateZ(0deg)' }}>
                  <span className="text-4xl sm:text-5xl font-black tracking-tighter">Δ</span>
                </div>
              </div>
            </div>

            {/* LEFT FACE (Detonates LEFT) */}
            <div
              className="absolute inset-0 w-full h-full z-20 transition-all duration-[1.4s] ease-[0.25,1,0.5,1] group-[.is-detonated]:-translate-x-[40%] group-[.is-detonated]:-translate-y-[10%] group-[.is-detonated]:scale-110 group-[.is-detonated]:opacity-0 group-[.is-detonated]:rotate-[-8deg] drop-shadow-[-15px_10px_20px_rgba(0,0,0,0.7)]"
              style={{ clipPath: 'polygon(-0.5% 14.5%, 50.5% 29.5%, 50.5% 100.5%, -0.5% 85.5%)' }}
            >
              <Image src="/hero_monolith_texture.png" alt="Stone Face Sinister" fill className="object-cover brightness-[0.7] saturate-0" unoptimized />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-transparent pointer-events-none" />
            </div>

            {/* RIGHT FACE (Detonates RIGHT) */}
            <div
              className="absolute inset-0 w-full h-full z-20 transition-all duration-[1.3s] ease-[0.25,1,0.5,1] group-[.is-detonated]:translate-x-[40%] group-[.is-detonated]:-translate-y-[10%] group-[.is-detonated]:scale-110 group-[.is-detonated]:opacity-0 group-[.is-detonated]:rotate-[8deg] drop-shadow-[15px_10px_20px_rgba(0,0,0,0.9)]"
              style={{ clipPath: 'polygon(49.5% 29.5%, 100.5% 14.5%, 100.5% 85.5%, 50% 100.5%)' }}
            >
              <Image src="/hero_monolith_texture.png" alt="Stone Face Dexter" fill className="object-cover brightness-[0.35] saturate-0" unoptimized />
              <div className="absolute inset-0 bg-gradient-to-l from-black/95 via-black/40 to-transparent pointer-events-none" />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
