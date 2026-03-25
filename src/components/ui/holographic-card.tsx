"use client";

import React, { useRef, useEffect } from 'react';

const HolographicCard = () => {
    const cardRef = useRef<HTMLDivElement>(null);
    const rotRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let angle = 0;
        let raf: number;
        const spin = () => {
            angle += 0.3;
            if (rotRef.current) {
                rotRef.current.style.transform = `rotate(${angle}deg)`;
            }
            raf = requestAnimationFrame(spin);
        };
        raf = requestAnimationFrame(spin);
        return () => cancelAnimationFrame(raf);
    }, []);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const card = cardRef.current;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;

        card.style.setProperty('--x', `${x}px`);
        card.style.setProperty('--y', `${y}px`);
        card.style.setProperty('--bg-x', `${(x / rect.width) * 100}%`);
        card.style.setProperty('--bg-y', `${(y / rect.height) * 100}%`);
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    };

    const handleMouseLeave = () => {
        if (!cardRef.current) return;
        const card = cardRef.current;
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
        card.style.setProperty('--x', `50%`);
        card.style.setProperty('--y', `50%`);
        card.style.setProperty('--bg-x', '50%');
        card.style.setProperty('--bg-y', '50%');
    };

    return (
        <div 
            className="component-card holographic-card holo-glass" 
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            <div className="holo-content flex items-center justify-center w-full h-full">
                {/* spinning ring */}
                <div 
                  ref={rotRef}
                  className="absolute inset-0 flex items-center justify-center pointer-events-none"
                >
                  <svg viewBox="0 0 150 150" className="w-[145px] h-[145px] overflow-visible">
                    <defs>
                      <path
                        id="circle-path-holo"
                        d="M 75,75 m -60,0 a 60,60 0 1,1 120,0 a 60,60 0 1,1 -120,0"
                      />
                    </defs>
                    <text fill="rgba(255,255,255,0.85)" className="text-[10px] font-semibold uppercase tracking-widest">
                      <textPath href="#circle-path-holo" textLength="377" lengthAdjust="spacing">
                        · Free Estimation · Free Estimation ·
                      </textPath>
                    </text>
                  </svg>
                </div>
                {/* play button */}
                <button
                  className="relative z-10 w-16 h-16 bg-[#F9A825] hover:bg-[#F4511E] rounded-md flex items-center justify-center shadow-xl shadow-[#F9A825]/50 hover:scale-110 transition-all duration-300 pointer-events-auto"
                  aria-label="Free Estimation"
                >
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                  </svg>
                </button>
            </div>
            <div className="holo-glow"></div>
        </div>
    );
};

export default HolographicCard;
