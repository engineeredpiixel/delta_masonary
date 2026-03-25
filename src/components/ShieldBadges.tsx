"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const badges = [
  {
    color: "#2E7D32",
    light: "#43A047",
    borderColor: "#4CAF50",
    title: ["MASONRY", "CONTRACTOR"],
    acronym: "MCAA",
    subtitle: ["Mason Contractors", "Association of America"],
    image: "/cert-masonry.png",
  },
  {
    color: "#C6920B",
    light: "#D4A017",
    borderColor: "#E5AD0E",
    title: ["APPROVED", "MEMBER"],
    acronym: "BAC",
    subtitle: ["Bricklayers & Allied", "Craftworkers Union"],
    image: "/cert-approved.png",
  },
  {
    color: "#1565C0",
    light: "#1E88E5",
    borderColor: "#42A5F5",
    title: ["HEALTH &", "SAFETY"],
    acronym: "OSHA",
    subtitle: ["Occupational Safety", "& Health Certified"],
    image: "/cert-health.png",
  },
];

export default function ShieldBadges() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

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
    <section
      ref={sectionRef}
      className="relative z-20 -mt-28 pb-16 pt-8"
      style={{ background: "linear-gradient(to bottom, transparent 45%, white 45%)" }}
    >
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-12">
          {badges.map((badge, i) => (
            <div
              key={badge.acronym}
              className={`relative z-10 w-[260px] sm:w-[280px] h-[380px] sm:h-[420px] group/ashlar cursor-pointer drop-shadow-[0_25px_45px_rgba(0,0,0,0.3)] hover:drop-shadow-[0_40px_80px_rgba(0,0,0,0.6)] ${
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-16"
              } transition-all duration-[1s] ease-[0.25,1,0.5,1] hover:-translate-y-4`}
              style={{ transitionDelay: `${200 + i * 150}ms` }}
            >
              {/* The Ashlar Mask Container */}
              <div 
                className="absolute inset-0 w-full h-full bg-[#111] overflow-hidden transition-all duration-[1s] ease-[0.25,1,0.5,1]
                  [clip-path:polygon(15%_0%,100%_0%,100%_25%,85%_25%,85%_50%,100%_50%,100%_75%,85%_75%,85%_100%,0%_100%,0%_75%,15%_75%,15%_50%,0%_50%,0%_25%,15%_25%)]
                  group-hover/ashlar:[clip-path:polygon(0%_0%,100%_0%,100%_25%,100%_25%,100%_50%,100%_50%,100%_75%,100%_75%,100%_100%,0%_100%,0%_75%,0%_75%,0%_50%,0%_50%,0%_25%,0%_25%)]"
              >
                
                {/* Embedded 8K Photograph */}
                <Image 
                  src={badge.image}
                  alt={badge.title.join(" ")}
                  fill
                  className="object-cover transition-all duration-[2s] ease-[0.25,1,0.5,1] scale-[1.3] group-hover/ashlar:scale-100 opacity-60 group-hover/ashlar:opacity-100 grayscale-[40%] group-hover/ashlar:grayscale-0"
                  unoptimized
                />

                {/* Volumetric Dark Glaze Shadow to embed text deeply */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent transition-opacity duration-[1.5s] ease-[0.25,1,0.5,1] opacity-[0.85] group-hover/ashlar:opacity-70 pointer-events-none" />
                
                {/* Structural Glass Typography HUD */}
                <div className="absolute inset-0 p-5 flex flex-col items-center justify-end z-20 pointer-events-none transition-transform duration-[1s] ease-[0.25,1,0.5,1] group-hover/ashlar:-translate-y-2">
                   
                   {/* CERTIFIED Tag */}
                   <div 
                      className="px-6 py-1.5 mb-2 transition-transform duration-700 group-hover/ashlar:-translate-y-1 bg-black/60 backdrop-blur-md border border-white/20 shadow-[0_5px_15px_rgba(0,0,0,0.5)]"
                      style={{
                        clipPath: "polygon(8% 0%, 92% 0%, 100% 50%, 92% 100%, 8% 100%, 0% 50%)",
                      }}
                   >
                      <span className="text-white text-[10px] font-bold tracking-[0.3em] uppercase drop-shadow-md">
                        CERTIFIED
                      </span>
                   </div>

                   {/* Titles */}
                   <div className="flex flex-col items-center mb-4 mt-2">
                     {badge.title.map((line, li) => (
                       <span
                         key={li}
                         className="text-white text-[18px] sm:text-[20px] font-black leading-[1.1] text-center uppercase tracking-wide drop-shadow-[0_4px_10px_rgba(0,0,0,1)]"
                       >
                         {line}
                       </span>
                     ))}
                   </div>

                   {/* Ornamental Horizontal Masonry Rupture Line */}
                   <div className="flex items-center gap-3 w-full max-w-[140px] mb-4">
                     <div className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent to-white/40" />
                     <div className="w-2.5 h-2.5 rotate-45 border-[1.5px] transition-colors duration-700 shadow-[0_0_10px_rgba(0,0,0,0.5)]" style={{ borderColor: badge.borderColor, backgroundColor: 'transparent' }} />
                     <div className="h-[1.5px] flex-1 bg-gradient-to-l from-transparent to-white/40" />
                   </div>

                   {/* Emblazoned Acronym */}
                   <div className="px-5 py-1.5 mb-2 border border-white/20 bg-white/5 backdrop-blur-sm group-hover/ashlar:bg-white/10 transition-colors duration-700 rounded-sm shadow-[inset_0_0_15px_rgba(0,0,0,0.5)]">
                     <span 
                        className="text-[26px] sm:text-[30px] font-black tracking-widest leading-none drop-shadow-lg transition-colors duration-700"
                        style={{ color: badge.borderColor }}
                     >
                       {badge.acronym}
                     </span>
                   </div>

                   {/* Ultra-Fine Subtitle (Parallax Sliding Up) */}
                   <div className="grid grid-rows-[0fr] group-hover/ashlar:grid-rows-[1fr] transition-[grid-template-rows] duration-[800ms] ease-[0.25,1,0.5,1] w-full">
                     <div className="overflow-hidden">
                       <div className="flex flex-col items-center pt-[12px]">
                         {badge.subtitle.map((line, li) => (
                           <span
                             key={li}
                             className="text-gray-200 text-[10px] sm:text-[11px] text-center leading-[1.6] font-semibold uppercase tracking-[0.1em]"
                           >
                             {line}
                           </span>
                         ))}
                       </div>
                     </div>
                   </div>

                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
