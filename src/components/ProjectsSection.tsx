"use client";

import { useEffect, useRef, useState } from "react";
import { CardCarousel } from "@/components/ui/card-carousel";

const projectImages = [
  { src: "/service-tuckpointing.png", title: "Historic Masonry Rescue", category: "Tuckpointing", location: "Oak Park, IL" },
  { src: "/service-brick-repair.png", title: "Facade Restoration", category: "Brick Repair", location: "Lincoln Park, IL" },
  { src: "/service-historic.png", title: "Heritage Revival", category: "Historic Restoration", location: "Evanston, IL" },
  { src: "/service-chimney.png", title: "Complete Rebuild", category: "Chimney Repair", location: "Naperville, IL" },
  { src: "/service-stone.png", title: "Custom Stone Entryway", category: "Stone Masonry", location: "Lake Forest, IL" },
  { src: "/service-commercial.png", title: "Warehouse Block Work", category: "Commercial Masonry", location: "Chicago, IL" }
];

export default function ProjectsSection() {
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
    <section
      ref={sectionRef}
      className="bg-[#f8f9fa] py-20 sm:py-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div
            className={`transition-all duration-700 w-full ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
        >
            <CardCarousel
                images={projectImages}
                autoplayDelay={3000}
                showPagination={true}
                showNavigation={false}
            />
        </div>
      </div>
    </section>
  );
}
