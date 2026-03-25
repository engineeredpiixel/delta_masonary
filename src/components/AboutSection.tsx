"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const stats = [
  {
    label: "EXPERIENCE",
    number: "20+",
    description: "Years in Business",
    gradient: "radial-gradient(circle at 50% 60%, #FDE68A44 0%, #FDF6E3 60%, #F9FAFB 100%)",
    sparkleColor: "#D4A017",
  },
  {
    label: "PROJECTS DONE",
    number: "1,500+",
    description: "Happy Homeowners",
    gradient: "radial-gradient(circle at 50% 60%, #FECDD344 0%, #FFF1F2 60%, #F9FAFB 100%)",
    sparkleColor: "#E57373",
  },
  {
    label: "OUR REACH",
    number: "50+",
    description: "Cities Served",
    gradient: "radial-gradient(circle at 50% 60%, #FEF08A33 0%, #FEFCE8 60%, #F9FAFB 100%)",
    sparkleColor: "#C6920B",
  },
];

export default function AboutSection() {
  const [visible, setVisible] = useState(false);
  const [isScrolledOpen, setIsScrolledOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const vaultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Omni-Scroll Direction Tracker for the Architect's Vault
  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      if (!vaultRef.current) return;
      const rect = vaultRef.current.getBoundingClientRect();
      const isVisible = rect.top < window.innerHeight && rect.bottom > 0;

      const currentScrollY = window.scrollY;
      const scrollingDown = currentScrollY > lastScrollY;
      const scrollingUp = currentScrollY < lastScrollY;

      if (isVisible) {
        if (scrollingDown && currentScrollY - lastScrollY > 5) {
          setIsScrolledOpen(true);
        } else if (scrollingUp && lastScrollY - currentScrollY > 5) {
          setIsScrolledOpen(false);
        }
      }
      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isOpen = isHovered || isScrolledOpen;

  return (
    <section
      ref={sectionRef}
      className="bg-white py-20 sm:py-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

          {/* ── LEFT: Image with decorative elements ── */}
          <div
            className={`relative w-full lg:w-[45%] flex-shrink-0 transition-all duration-700 delay-100 ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
              }`}
          >
            {/* Decorative warm shape behind image */}
            <div className="absolute -top-6 -left-6 w-40 h-40 rounded-3xl bg-[#F9A825]/15 -z-0" />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-full bg-[#F4511E]/10 -z-0" />

            {/* ── LEFT: The Architect's Vault Engine ── */}
            <div
              ref={vaultRef}
              className={`relative z-10 w-full aspect-[4/5] mx-auto group/vault cursor-pointer drop-shadow-[0_40px_80px_rgba(0,0,0,0.4)] ${isOpen ? "is-open" : ""}`}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >

              {/* The Imperial Arch Mask */}
              <div
                className="absolute inset-0 overflow-hidden bg-[#0a0a0a] ring-1 ring-white/10"
                style={{ borderRadius: '50% 50% 0 0 / 25% 25% 0 0' }}
              >
                {/* Background: The Majestic Reveal */}
                <div className="absolute inset-0 w-full h-full z-0">
                  <Image
                    src="/premium_about_interior.png"
                    alt="Luxurious Stone Courtyard"
                    fill
                    className="object-cover transition-transform duration-[2.5s] ease-out scale-125 group-[.is-open]/vault:scale-100"
                    unoptimized
                  />
                  {/* Dynamic interior volumetric shadowing */}
                  <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.6)] pointer-events-none" />
                </div>

                {/* Foreground: The Interlocking Masonry Vault Doors */}

                {/* Left Vault Door (Mathematical Spline A) */}
                <div
                  className="absolute inset-0 w-full h-full z-20 transition-all duration-[1.5s] ease-[0.25,1,0.5,1] group-[.is-open]/vault:-translate-x-[60%] group-[.is-open]/vault:scale-[1.1] scale-[1.005] drop-shadow-[20px_0_30px_rgba(0,0,0,0.9)]"
                  style={{ clipPath: 'polygon(0% 0%, 50% 0%, 40% 16.6%, 50% 33.3%, 40% 50%, 50% 66.6%, 40% 83.3%, 50% 100%, 0% 100%)' }}
                >
                  <Image src="/premium_about_solid_masonry.png" alt="Raw Stone Left Panel" fill className="object-cover" unoptimized />
                  {/* Door lighting gradient */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/60 pointer-events-none" />
                </div>

                {/* Right Vault Door (Mathematical Spline Inverse B) */}
                <div
                  className="absolute inset-0 w-full h-full z-10 transition-all duration-[1.5s] ease-[0.25,1,0.5,1] group-[.is-open]/vault:translate-x-[60%] group-[.is-open]/vault:scale-[1.1] scale-[1.005]"
                  style={{ clipPath: 'polygon(100% 0%, 100% 100%, 50% 100%, 40% 83.3%, 50% 66.6%, 40% 50%, 50% 33.3%, 40% 16.6%, 50% 0%)' }}
                >
                  <Image src="/premium_about_solid_masonry.png" alt="Raw Stone Right Panel" fill className="object-cover" unoptimized />
                  {/* Door lighting gradient */}
                  <div className="absolute inset-0 bg-gradient-to-l from-transparent to-black/60 pointer-events-none" />
                </div>

              </div>

            </div>

            {/* Floating experience badge */}
            <div
              className={`absolute -bottom-4 -right-4 sm:bottom-6 sm:-right-8 z-20 holo-glass text-white px-5 py-4 transition-all duration-500 hover:-translate-y-2 cursor-default ${visible ? "opacity-100 scale-100" : "opacity-0 scale-75"
                }`}
            >
              <span className="text-3xl font-black text-[#F9A825] leading-none block">20+</span>
              <span className="text-xs font-semibold tracking-wider uppercase text-gray-300 mt-1 block">Years of<br />Excellence</span>
            </div>
          </div>

          {/* ── RIGHT: Content ── */}
          <div className="w-full lg:w-[55%]">
            {/* About Us label */}
            <div
              className={`flex items-center gap-2 mb-5 transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                }`}
            >
              <span className="text-[#F4511E] text-base">✦</span>
              <span className="text-[#F4511E] text-xs font-bold tracking-[0.25em] uppercase">
                About Us
              </span>
            </div>

            {/* Heading */}
            <h2
              className={`text-3xl sm:text-4xl lg:text-[2.6rem] leading-[1.15] font-extrabold text-gray-900 mb-6 transition-all duration-700 delay-300 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
            >
              At <span className="text-[#b8960c]">Delta Masonry</span> our commitment to{" "}
              <span className="inline-block align-middle mx-1 relative w-[70px] h-[32px] sm:w-[90px] sm:h-[40px] rounded-full overflow-hidden">
                <Image
                  src="/inline-masonry.png"
                  alt="masonry"
                  fill
                  className="object-cover"
                  unoptimized
                />
              </span>{" "}
              <span className="font-extrabold">quality craftsmanship is unwavering.</span>{" "}
              <span className="font-normal text-gray-500">
                Backed by years of expertise and a hands-on approach
              </span>
            </h2>

            {/* Description */}
            <p
              className={`text-gray-500 text-base leading-relaxed mb-10 max-w-[540px] transition-all duration-700 delay-400 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
            >
              From tuckpointing and brick repair to chimney restoration and custom stonework
              — we bring precision, durability, and beauty to every project. Trusted by
              homeowners across the Chicagoland area for over two decades.
            </p>

            {/* Stat cards */}
            <div
              className={`grid grid-cols-1 sm:grid-cols-3 gap-4 transition-all duration-700 delay-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
            >
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  style={{ transitionDelay: `${550 + i * 100}ms` }}
                  className={`relative overflow-hidden rounded-lg px-6 py-6 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                    }`}
                >
                  {/* Radial gradient background */}
                  <div
                    className="absolute inset-0 -z-0"
                    style={{
                      background: stat.gradient,
                    }}
                  />

                  {/* Decorative sparkle pattern */}
                  <svg
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[50%] opacity-[0.12]"
                    viewBox="0 0 200 60"
                    fill="none"
                  >
                    {[0, 30, 60, 90, 120, 150].map((x) => (
                      <path
                        key={x}
                        d={`M${x + 15} 20 L${x + 18} 28 L${x + 25} 30 L${x + 18} 32 L${x + 15} 40 L${x + 12} 32 L${x + 5} 30 L${x + 12} 28 Z`}
                        fill={stat.sparkleColor}
                      />
                    ))}
                  </svg>

                  {/* Content */}
                  <div className="relative z-10">
                    <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-gray-600 block mb-6">
                      {stat.label}
                    </span>
                    <span className="text-4xl sm:text-[2.8rem] font-black text-gray-900 leading-none block mb-1.5">
                      {stat.number}
                    </span>
                    <span className="text-sm text-gray-500 font-medium italic">
                      {stat.description}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
