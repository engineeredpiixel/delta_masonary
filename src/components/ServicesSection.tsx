"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const services = [
  {
    letter: "B",
    title: "Tuckpointing",
    description:
      "Expert mortar joint repair and replacement to restore your brick's structural integrity and curb appeal.",
    image: "/service-tuckpointing.png",
    color: "#E65100",
  },
  {
    letter: "R",
    title: "Brick Repair",
    description:
      "Professional brick replacement and repair services for cracked, damaged, or deteriorating brickwork.",
    image: "/service-brick-repair.png",
    color: "#BF360C",
  },
  {
    letter: "C",
    title: "Chimney Repair",
    description:
      "Complete chimney rebuilds, cap installation, and flashing repair to protect your home from water damage.",
    image: "/service-chimney.png",
    color: "#F57F17",
  },
  {
    letter: "M",
    title: "Masonry Repair",
    description:
      "Full-service masonry restoration including walls, steps, foundations, and retaining wall repairs.",
    image: "/service-masonry.png",
    color: "#4E342E",
  },
  {
    letter: "F",
    title: "Concrete Services",
    description:
      "From driveways and sidewalks to patios and foundations — precision concrete pouring and finishing.",
    image: "/service-concrete.png",
    color: "#546E7A",
  },
  {
    letter: "S",
    title: "Stone Masonry",
    description:
      "Custom natural stone installation and repair for walls, veneers, and decorative architectural features.",
    image: "/service-stone.png",
    color: "#2E7D32",
  },
  {
    letter: "P",
    title: "Power Washing",
    description:
      "High-pressure cleaning to remove dirt, mold, and stains from brick, stone, concrete, and siding.",
    image: "/service-powerwash.png",
    color: "#0277BD",
  },
  {
    letter: "K",
    title: "Commercial Masonry",
    description:
      "Large-scale masonry solutions for commercial buildings, storefronts, and industrial properties.",
    image: "/service-commercial.png",
    color: "#283593",
  },
  {
    letter: "H",
    title: "Historic Restoration",
    description:
      "Specialized restoration preserving the character of historical buildings with period-accurate techniques.",
    image: "/service-historic.png",
    color: "#6A1B9A",
  },
  {
    letter: "L",
    title: "Limestone Restoration",
    description:
      "Expert limestone cleaning, repair, and replacement to restore ornamental and structural limestone.",
    image: "/service-limestone.png",
    color: "#9E9D24",
  },
];

export default function ServicesSection() {
  const [visible, setVisible] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  const cardsPerPage = 6;
  const totalPages = Math.ceil(services.length / cardsPerPage);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Auto-advance carousel — only starts after section is visible
  useEffect(() => {
    if (!visible) return;
    const timer = setInterval(() => {
      setCurrentPage((prev) => (prev + 1) % totalPages);
    }, 10000);
    return () => clearInterval(timer);
  }, [totalPages, visible]);

  const currentServices = services.slice(
    currentPage * cardsPerPage,
    currentPage * cardsPerPage + cardsPerPage
  );

  return (
    <section
      ref={sectionRef}
      className="bg-white py-20 sm:py-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="mb-14">
          <div
            className={`flex items-center gap-2 mb-4 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              }`}
          >
            <span className="text-[#F4511E] text-base">✦</span>
            <span className="text-[#F4511E] text-xs font-bold tracking-[0.25em] uppercase">
              What We Offer
            </span>
          </div>

          <h2
            className={`text-3xl sm:text-4xl lg:text-[2.6rem] leading-[1.15] max-w-2xl transition-all duration-700 delay-100 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
          >
            <span className="font-normal text-gray-900">Take A Brief </span>
            <span className="font-extrabold text-gray-900">
              Look At Some Of The Services
            </span>
            <span className="font-normal text-gray-500"> We Offer</span>
          </h2>
        </div>

        {/* Service Cards Grid */}
        <div
          className={`transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentServices.map((service, i) => (
              <div
                key={service.title}
                className="relative w-full aspect-[4/5] group/shield cursor-pointer drop-shadow-[0_20px_35px_rgba(0,0,0,0.15)] hover:drop-shadow-[0_45px_65px_rgba(0,0,0,0.4)] transition-all duration-[1s] ease-[0.25,1,0.5,1] hover:-translate-y-4"
                style={{
                  animation: visible
                    ? `fadeSlideUp 0.6s ease ${i * 0.1}s both`
                    : "none",
                }}
              >
                {/* The 6-Point Hexagonal Crest Mask */}
                <div 
                  className="absolute inset-0 w-full h-full overflow-hidden transition-all duration-[1s] ease-[0.25,1,0.5,1] bg-black
                    [clip-path:polygon(50%_0%,100%_15%,100%_85%,50%_100%,0%_85%,0%_15%)] 
                    group-hover/shield:[clip-path:polygon(50%_0%,100%_0%,100%_100%,50%_100%,0%_100%,0%_0%)]"
                >
                  
                  {/* Image Background */}
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover opacity-80 group-hover/shield:opacity-100 transition-transform duration-[1.5s] ease-[0.25,1,0.5,1] scale-125 group-hover/shield:scale-100"
                    unoptimized
                  />

                  {/* Base Gradient Overlay (Always visible for Title readability) */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent transition-opacity duration-[1s] opacity-70 group-hover/shield:opacity-90" />

                  {/* Inner Content Block */}
                  <div className="absolute inset-0 p-8 sm:p-10 flex flex-col justify-end text-white z-10 pointer-events-none">
                    
                    {/* Floating Geometric Interlocking Accent Logo */}
                    <div 
                      className="w-14 h-14 mb-auto flex items-center justify-center border border-white/20 backdrop-blur-sm bg-white/10 transition-all duration-[1s] ease-[0.25,1,0.5,1] group-hover/shield:-translate-y-4 group-hover/shield:rotate-[30deg] opacity-0 group-hover/shield:opacity-100"
                      style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}
                    >
                      <span className="text-2xl font-black tracking-widest transition-transform duration-[1s] group-hover/shield:-rotate-[30deg] text-white">
                         {service.letter}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl sm:text-[1.75rem] font-extrabold tracking-tight mb-4 transition-transform duration-[800ms] group-hover/shield:-translate-y-2 leading-none drop-shadow-md">
                       {service.title}
                    </h3>
                    
                    {/* Hidden Description Area (Slides UP on Hover) */}
                    <div className="grid grid-rows-[0fr] group-hover/shield:grid-rows-[1fr] transition-[grid-template-rows] duration-[800ms] ease-[0.25,1,0.5,1]">
                      <div className="overflow-hidden">
                        <div className="flex items-end justify-between gap-4 pt-2">
                          <p className="text-gray-300 text-[15px] leading-relaxed font-light line-clamp-3">
                            {service.description}
                          </p>
                          
                          {/* Action Arrow */}
                          <div className="w-12 h-12 shrink-0 rounded-full bg-[#F4511E] flex flex-col items-center justify-center transition-all duration-500 group-hover/shield:scale-110 group-hover/shield:rotate-45 shadow-[0_0_20px_rgba(244,81,30,0.5)]">
                             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                               <line x1="7" y1="17" x2="17" y2="7" />
                               <polyline points="7 7 17 7 17 17" />
                             </svg>
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Carousel Dots */}
        <div className="flex justify-center gap-2.5 mt-10">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i)}
              className={`rounded-full transition-all duration-300 ${currentPage === i
                  ? "w-3 h-3 bg-gray-900"
                  : "w-2.5 h-2.5 bg-gray-300 hover:bg-gray-400"
                }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
