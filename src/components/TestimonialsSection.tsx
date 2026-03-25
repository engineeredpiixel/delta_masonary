"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const testimonials = [
  {
    text: "From the first consultation to the final reveal, Delta Masonry made our project exciting. They truly listened to our ideas and brought them to life with incredible attention to detail.",
    name: "Ramu Biharilal",
    title: "Homeowner",
  },
  {
    text: "Our historic 1920s greystone was severely weathering. Delta's tuckpointing matched the original mortar color so perfectly, you'd never know repairs were made. Absolute artisans.",
    name: "Sarah V.",
    title: "Historic Property Owner",
  },
  {
    text: "After a severe winter, our chimney was crumbling. The team arrived on time, secured the structural integrity, and left the worksite impeccably clean. Highly recommend their chimney rebuilds.",
    name: "Marcus T.",
    title: "Residential Client",
  },
  {
    text: "We needed a complete commercial brick facade replacement for our new storefront. The Delta Masonry crew executed the large-scale block work flawlessly and well within our strict timeline.",
    name: "Elena Rodriguez",
    title: "Retail Manager",
  },
  {
    text: "The custom natural stone entryway they built for our driveway exceeded all expectations. It has become the absolute focal point of our property's curb appeal. Stunning craftsmanship.",
    name: "David H.",
    title: "Homeowner",
  },
  {
    text: "Finding reliable contractors who handle true structural masonry is tough. Delta diagnosed our foundation settlement cracks immediately and performed a seamless structural brick repair.",
    name: "James L.",
    title: "Property Investor",
  },
  {
    text: "They constructed an incredible retaining wall in our backyard using heavy architectural blocks. The grading, the drainage, and the aesthetic finish were all handled with supreme professionalism.",
    name: "Amanda K.",
    title: "Landscape Project",
  },
  {
    text: "We hired them to power wash and seal our entire exterior brick envelope. Decades of city grime was removed safely without damaging the porous old brick. Our home looks brand new.",
    name: "Robert M.",
    title: "Residential Client",
  },
  {
    text: "The precision of their concrete pouring on our expansive new patio was top-tier. They integrated a stamped border that seamlessly ties the new concrete into our existing masonry walls.",
    name: "Linda C.",
    title: "Homeowner",
  }
];

export default function TestimonialsSection() {
  const [visible, setVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Auto-advance testimonials every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      if (!isFading) {
        setIsFading(true);
        setTimeout(() => {
          setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
          setIsFading(false);
        }, 200);
      }
    }, 5000);
    return () => clearInterval(timer);
  }, [isFading]);

  const handlePrev = () => {
    if (isFading) return;
    setIsFading(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
      setIsFading(false);
    }, 200);
  };

  const handleNext = () => {
    if (isFading) return;
    setIsFading(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
      setIsFading(false);
    }, 200);
  };

  return (
    <section ref={sectionRef} className="bg-white py-24 sm:py-32 overflow-hidden relative z-10 w-full">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">

        {/* Main Grid: Left (Quote) / Right (Header + Image) */}
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-0 transition-all duration-1000 delay-100 w-full ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}>

          {/* ── LEFT COLUMN ── */}
          <div className="flex flex-col lg:pr-16 relative w-full h-full">

            {/* Huge quote watermark filling dead space */}
            <div className="absolute top-8 right-0 lg:right-[10%] pointer-events-none select-none z-0 opacity-[0.03]">
              <span className="font-serif text-[18rem] lg:text-[24rem] leading-none font-black text-[#1a1a1a]">“</span>
            </div>

            {/* Label */}
            <div className="flex items-center gap-2 mb-4 relative z-10">
              <span className="text-[#F4511E] text-lg leading-none transform -translate-y-0.5">✦</span>
              <span className="text-[#F4511E] text-[12px] font-bold tracking-[0.2em] uppercase">Testimonials</span>
            </div>

            {/* Heading */}
            <h2 className="text-[2.2rem] sm:text-[2.75rem] lg:text-[2.85rem] leading-[1.1] text-gray-900 mb-12 tracking-tight relative z-10">
              Reliable, <span className="font-black">Professional,<br className="hidden sm:block" />
                And Truly Cared About</span><br className="hidden sm:block" />
              <span className="font-light text-gray-600">Every Detail</span>
            </h2>

            {/* The Quoted Review Block */}
            <div className="relative z-10 mt-auto border-t border-gray-100 pt-10 pb-6 lg:pb-0">
              
              {/* Header row: Quote Icon & Arrows */}
              <div className="flex items-center justify-between mb-8">
                {/* Yellow Quote Circle */}
                <div className="w-[60px] h-[60px] rounded-full bg-[#F9A825] flex items-center justify-center shadow-lg shadow-[#F9A825]/20">
                  {/* The double quote mark in black */}
                  <span className="font-serif text-4xl font-black text-[#1a1209] mt-3 tracking-tighter">“</span>
                </div>

                {/* Navigation Arrows */}
                <div className="flex gap-2">
                  <button onClick={handlePrev} className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:border-gray-400 transition-colors bg-white">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button onClick={handleNext} className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-[#F4511E] hover:border-[#F4511E] transition-colors bg-white">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Quote Text */}
              <p className={`text-[#1a1a1a] text-lg sm:text-[1.25rem] font-medium leading-[1.65] tracking-tight mb-8 sm:max-w-[95%] transition-opacity duration-200 ${isFading ? "opacity-0" : "opacity-100"}`}>
                “{testimonials[currentIndex].text}”
              </p>

              {/* Author Section */}
              <div className={`flex items-center gap-4 transition-opacity duration-200 ${isFading ? "opacity-0" : "opacity-100"}`}>
                {/* Faint grey horizontal line */}
                <div className="w-10 h-[1.5px] bg-gray-200"></div>
                <div className="flex flex-col">
                  <span className="font-bold text-[#1a1a1a] text-[14px] tracking-wide">{testimonials[currentIndex].name}</span>
                  <span className="text-gray-500 text-[11px] font-semibold mt-0.5 uppercase tracking-wider">{testimonials[currentIndex].title}</span>
                </div>
              </div>

            </div>

          </div>

          {/* ── RIGHT COLUMN ── */}
          <div className="flex flex-col lg:pl-20 relative border-t lg:border-t-0 lg:border-l border-dashed border-gray-300 pt-16 lg:pt-0 w-full justify-center">

            {/* ── RIGHT: The Apex Masonry Accordion ── */}
            <div className="relative w-full max-w-[500px] aspect-[4/5] sm:aspect-square lg:aspect-[4/5] mx-auto lg:mx-0 flex gap-1 sm:gap-2 group/accordion cursor-pointer drop-shadow-[0_25px_45px_rgba(0,0,0,0.15)]">
              
              {/* Panel 1 */}
              <div 
                className="relative flex-1 hover:flex-[4] h-full overflow-hidden transition-all duration-[1s] ease-[0.25,1,0.5,1] group/panel rounded-sm
                  [clip-path:polygon(0_5%,100%_0,100%_95%,0_100%)] hover:![clip-path:polygon(0_0,100%_0,100%_100%,0_100%)] 
                  group-hover/accordion:[&:not(:hover)]:[clip-path:polygon(0_8%,100%_0,100%_92%,0_100%)]"
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] max-w-none h-full">
                  <Image src="/premium_testimonial_1.png" alt="Luxury Custom Fire Pit" fill className="object-cover transition-transform duration-[2s] group-hover/panel:scale-105" unoptimized />
                </div>
                {/* Overlay that darkens slightly unless hovered */}
                <div className="absolute inset-0 bg-black/40 group-hover/panel:bg-transparent transition-colors duration-[1s]" />
              </div>

              {/* Panel 2 */}
              <div 
                className="relative flex-1 hover:flex-[4] h-full overflow-hidden transition-all duration-[1s] ease-[0.25,1,0.5,1] group/panel rounded-sm
                  [clip-path:polygon(0_0,100%_5%,100%_100%,0_95%)] hover:![clip-path:polygon(0_0,100%_0,100%_100%,0_100%)]
                  group-hover/accordion:[&:not(:hover)]:[clip-path:polygon(0_0,100%_8%,100%_100%,0_92%)]"
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] max-w-none h-full">
                  <Image src="/premium_testimonial_2.png" alt="Tuckpointing Details" fill className="object-cover transition-transform duration-[2s] group-hover/panel:scale-105" unoptimized />
                </div>
                <div className="absolute inset-0 bg-black/40 group-hover/panel:bg-transparent transition-colors duration-[1s]" />
              </div>

              {/* Panel 3 */}
              <div 
                className="relative flex-1 hover:flex-[4] h-full overflow-hidden transition-all duration-[1s] ease-[0.25,1,0.5,1] group/panel rounded-sm
                  [clip-path:polygon(0_5%,100%_0,100%_95%,0_100%)] hover:![clip-path:polygon(0_0,100%_0,100%_100%,0_100%)]
                  group-hover/accordion:[&:not(:hover)]:[clip-path:polygon(0_8%,100%_0,100%_92%,0_100%)]"
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] max-w-none h-full">
                  <Image src="/premium_testimonial_3.png" alt="Paver Driveway" fill className="object-cover transition-transform duration-[2s] group-hover/panel:scale-105" unoptimized />
                </div>
                <div className="absolute inset-0 bg-black/40 group-hover/panel:bg-transparent transition-colors duration-[1s]" />
              </div>

              {/* Panel 4 */}
              <div 
                className="relative flex-1 hover:flex-[4] h-full overflow-hidden transition-all duration-[1s] ease-[0.25,1,0.5,1] group/panel rounded-sm
                  [clip-path:polygon(0_0,100%_5%,100%_100%,0_95%)] hover:![clip-path:polygon(0_0,100%_0,100%_100%,0_100%)]
                  group-hover/accordion:[&:not(:hover)]:[clip-path:polygon(0_0,100%_8%,100%_100%,0_92%)]"
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] max-w-none h-full">
                  <Image src="/premium_testimonial_4.png" alt="Luxury Estate" fill className="object-cover transition-transform duration-[2s] group-hover/panel:scale-105" unoptimized />
                </div>
                <div className="absolute inset-0 bg-black/40 group-hover/panel:bg-transparent transition-colors duration-[1s]" />
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
