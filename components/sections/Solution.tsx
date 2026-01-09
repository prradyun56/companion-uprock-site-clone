"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

export default function Solution() {
  const containerRef = useRef<HTMLDivElement>(null);

  // 1. Track Scroll
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // 2. Physics
  const smoothProgress = useSpring(scrollYProgress, {
    mass: 0.1,
    stiffness: 100,
    damping: 20,
    restDelta: 0.001
  });

  // --- ANIMATIONS ---

  // A. Title "SOLUTION"
  const titleOpacity = useTransform(smoothProgress, [0.1, 0.35], [0, 1]);
  const titleScale = useTransform(smoothProgress, [0.1, 0.35], [1.1, 1]);

  // B. The Expanding Card
  const cardWidth = useTransform(smoothProgress, [0.2, 0.6], ["50%", "95%"]);
  const cardOpacity = useTransform(smoothProgress, [0.15, 0.3], [0, 1]);
  const cardY = useTransform(smoothProgress, [0.15, 0.5], ["100px", "0px"]);

  // C. Content inside
  const contentOpacity = useTransform(smoothProgress, [0.25, 0.5], [0, 1]);

  return (
    <section id="solution"
      ref={containerRef} 
      className="relative h-[150vh] w-full bg-gradient-to-b from-white to-[#fffaf0] overflow-hidden"
    >
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center py-10">
        
        {/* 1. TITLE SECTION (Top) */}
        <div className="w-full flex justify-center mb-6 md:mb-10 shrink-0 z-20">
          <motion.h2 
            style={{ opacity: titleOpacity, scale: titleScale }}
            className="text-[12vw] md:text-[9rem] font-bold text-[#FF6B00] tracking-tighter leading-none text-center"
          >
            Solution
          </motion.h2>
        </div>

        {/* 2. EXPANDING CARD SECTION (Bottom) */}
        <motion.div 
          style={{ 
            width: cardWidth, 
            opacity: cardOpacity,
            y: cardY
          }}
          className="relative bg-white rounded-[3rem] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.15)] flex flex-col items-center overflow-hidden z-10 mx-auto"
        >
          
          {/* Content Wrapper */}
          <motion.div 
            style={{ opacity: contentOpacity }}
            className="w-full h-full flex flex-col items-center py-8 md:py-10"
          >
            
            {/* Header Text */}
            <div className="text-center px-4 mb-6">
              <h3 className="text-[2.5rem] md:text-[3.5rem] font-semibold text-[#2c1810] tracking-tight leading-none mb-3">
                Companion
              </h3>
              <p className="text-[16px] md:text-[20px] max-w-xl mx-auto text-[#5e4b43] leading-relaxed">
                Companion is a personal AI device that learns thousands of conversations.
              </p>
            </div>

            {/* The Video Container */}
            <div className="relative w-full max-w-[1200px] flex justify-center">
              <div className="relative rounded-[2rem] overflow-hidden shadow-lg mx-auto" style={{ maxHeight: '60vh', width: 'auto', aspectRatio: '16/9' }}>
                 <video 
                  src="https://video.srv18.com/v/mp4/932811464d4e8b1ac71c45fd96184b35/1920" 
                  className="w-full h-full object-contain"
                  autoPlay 
                  muted 
                  loop 
                  playsInline
                />
              </div>
            </div>
            
            {/* REMOVED EXTRA </div> HERE */}

            {/* Button */}
            <div className="mt-6 md:mt-8">
              <button 
                className="bg-[#FF6B00] hover:bg-[#e56000] text-white rounded-full h-[50px] md:h-[60px] px-10 md:px-12 text-[16px] md:text-[18px] font-medium transition-all duration-300 shadow-xl hover:scale-105 active:scale-95"
              >
                Pre-order
              </button>
            </div>

          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}