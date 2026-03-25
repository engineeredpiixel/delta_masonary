"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const values = [
  {
    title: "Precision Tuckpointing",
    text: "Meticulously grinding out deteriorated mortar and replacing it with seamlessly color-matched joints to completely halt water damage.",
    image: "/service-tuckpointing.png",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
        <rect x="2" y="2" width="6" height="6" />
        <rect x="16" y="2" width="6" height="6" />
        <rect x="9" y="9" width="6" height="6" />
        <rect x="2" y="16" width="6" height="6" />
        <rect x="16" y="16" width="6" height="6" />
      </svg>
    )
  },
  {
    title: "Historic Restoration",
    text: "Preserving the classic, timeless beauty of Chicago's vintage greystones utilizing authentic materials and master-level artisanal techniques.",
    image: "/service-stone.png",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
        <polygon points="2,2 10,2 2,10" />
        <polygon points="22,2 14,2 22,10" />
        <polygon points="2,22 10,22 2,14" />
        <polygon points="22,22 14,22 22,14" />
      </svg>
    )
  },
  {
    title: "Structural Chimney Repair",
    text: "From crown capping and flue lining to complete structural teardowns out past the roofline, ensuring safety and perfect ventilation.",
    image: "/service-chimney.png",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square">
        <line x1="2" y1="22" x2="22" y2="2" />
        <line x1="9" y1="22" x2="22" y2="9" />
        <line x1="2" y1="15" x2="15" y2="2" />
        <line x1="2" y1="8" x2="8" y2="2" />
        <line x1="16" y1="22" x2="22" y2="16" />
      </svg>
    )
  },
  {
    title: "Custom Masonry & Patios",
    text: "Elevating the curb appeal of your property with flawlessly tailored brick pathways, heavy retaining walls, and custom-poured environments.",
    image: "/about-masonry.png",
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
        <rect x="9" y="2" width="6" height="6" />
        <rect x="2" y="9" width="6" height="6" />
        <rect x="9" y="9" width="6" height="6" />
        <rect x="16" y="9" width="6" height="6" />
        <rect x="9" y="16" width="6" height="6" />
      </svg>
    )
  }
];

export default function CoreValuesSection() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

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

  return (
    <section ref={sectionRef} className="relative bg-[#0d0d0d] py-24 sm:py-32 overflow-hidden border-t-2 border-dashed border-[#222]">
      {/* Background Image overlay for Glass Effect depth */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="/commitment-main.png" 
          alt="Masonry Background Pattern" 
          fill 
          className="object-cover opacity-15 saturate-0" 
          unoptimized 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-[#0d0d0d]/80 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        
        {/* Header Area */}
        <div className="mb-20 max-w-4xl">
          {/* Label */}
          <div className={`flex items-center gap-2 mb-6 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
            <svg className="w-4 h-4 text-[#F4511E]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
            </svg>
            <span className="text-[#F4511E] text-xs font-bold tracking-[0.2em] uppercase">
              OUR COMMITMENT
            </span>
          </div>

          {/* Heading */}
          <h2 className={`text-[2rem] sm:text-4xl lg:text-[2.8rem] leading-[1.2] text-white transition-all duration-700 delay-100 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <span className="font-light">Committed To </span>
            <span className="font-black">Quality</span>
            <span className="font-light"> Craftsmanship Integrity<br className="hidden sm:block"/> And Lasting Client Satisfaction</span>
          </h2>
        </div>

        {/* 4-Column Glassmorphism Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((val, idx) => (
            <div 
              key={idx} 
              className={`flex flex-col rounded-md overflow-hidden holo-glass hover:bg-white/10 hover:border-white/20 shadow-[0_8px_30px_rgb(0,0,0,0.5)] transition-all duration-500 hover:-translate-y-2 group ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
              style={{ transitionDelay: `${200 + idx * 100}ms` }}
            >
              {/* Image Header */}
              <div className="relative w-full aspect-[4/3] overflow-hidden">
                <Image 
                  src={val.image} 
                  alt={val.title} 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-110" 
                  unoptimized 
                />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent" />
              </div>

              {/* Glass Body */}
              <div className="px-6 pb-8 flex flex-col items-start relative z-10 -mt-8">
                {/* Floating Icon Badge */}
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#F9A825] to-[#F4511E] p-0.5 shadow-xl mb-6 relative">
                  <div className="w-full h-full bg-[#111] rounded-[15px] flex items-center justify-center text-[#F9A825] transition-colors duration-300 group-hover:bg-transparent group-hover:text-white">
                    {val.icon}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-3">
                  {val.title}
                </h3>

                {/* Description Text */}
                <p className="text-gray-400 text-sm leading-relaxed">
                  {val.text}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
