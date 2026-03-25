"use client";

import { useState } from "react";

const faqs = [
  {
    question: "What is tuckpointing, and how do I know if my building needs it?",
    answer: "Tuckpointing is the process of removing deteriorated mortar from brick joints and thoroughly replacing it with fresh mortar. You likely need it if you notice crumbling joints, visible cracks, or if water is beginning to seep into your building during storms."
  },
  {
    question: "Do you handle both residential home repairs and commercial properties?",
    answer: "Yes, Delta Masonry handles everything from small residential chimney or porch repairs to large-scale commercial brick and stone building restorations across the greater Chicagoland area."
  },
  {
    question: "How long does a typical masonry repair or restoration project take?",
    answer: "Timelines depend heavily on the project's size and complexity. Minor residential brick repairs can take a few days, while comprehensive historic restorations or large commercial jobs may require several weeks. We always provide a clear schedule before breaking ground."
  },
  {
    question: "Are you fully licensed and insured to perform structural masonry work?",
    answer: "Absolutely. We are fully licensed, bonded, and insured. Structural safety and strict compliance with local building codes and modern safety regulations are our top priorities on every single job site."
  },
  {
    question: "Can you perfectly match the color of my existing historic bricks and mortar?",
    answer: "Yes! Our master craftsmen specialize in historic restoration. We meticulously source and blend custom mortar colors and locate historically accurate replacement bricks to ensure a seamless, practically invisible repair."
  },
  {
    question: "Do you provide free estimates or on-site project consultations?",
    answer: "Yes, we proudly offer complimentary, no-obligation on-site evaluations. Our masonry experts will inspect your property, explain the necessary repairs, and provide a detailed, completely transparent budget estimate."
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-[#FAF9F6] py-24 sm:py-32 overflow-hidden border-t border-gray-200">
      <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-16">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <svg className="w-4 h-4 text-[#F4511E]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-[#F4511E] text-xs font-bold tracking-[0.2em] uppercase">
              Common Questions
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-[#111111] leading-tight mb-4">
            Frequently Asked <span className="text-[#F4511E]">Questions</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto">
            Everything you need to know about our masonry services, repair processes, and project timelines before we begin building your dream together.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            
            return (
              <div 
                key={idx} 
                className={`bg-white rounded-xl shadow-[0_4px_20px_rgb(0,0,0,0.03)] border transition-colors duration-300 ${isOpen ? 'border-[#F9A825]' : 'border-gray-100'}`}
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none group"
                >
                  <span className={`font-bold text-base sm:text-lg transition-colors ${isOpen ? 'text-[#F4511E]' : 'text-gray-900 group-hover:text-[#F4511E]'}`}>
                    {faq.question}
                  </span>
                  <div className={`ml-6 shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${isOpen ? 'bg-[#F4511E] text-white rotate-180' : 'bg-gray-100 text-gray-400 group-hover:bg-[#F9A825] group-hover:text-[#111]'}`}>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>
                
                <div 
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <p className="p-6 pt-0 text-gray-500 text-base leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
