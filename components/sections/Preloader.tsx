"use client";

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { useScroll, useMotionValueEvent } from 'framer-motion';

const Preloader = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Content Data
  const phrases = [
    "Feeling lonely?",
    "Your words unheard?",
    "Feeling misunderstood?"
  ];

  const images = [
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/61561567-aff4-4b45-b675-75315b7ca1b9-companion-uprock-pro/assets/images/chatgpt_image_23_iyun_2025_g_16_20_46-1.webp",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/61561567-aff4-4b45-b675-75315b7ca1b9-companion-uprock-pro/assets/images/chatgpt_image_23_iyun_2025_g_17_26_10-2.webp",
    "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/61561567-aff4-4b45-b675-75315b7ca1b9-companion-uprock-pro/assets/images/chatgpt_image_23_iyun_2025_g_17_19_29-3.webp"
  ];

  // Track scroll within this specific 300vh container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Update the active index based on scroll position
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest < 0.3) {
      setCurrentIndex(0);
    } else if (latest < 0.6) {
      setCurrentIndex(1);
    } else {
      setCurrentIndex(2);
    }
  });

  return (
    // 1. The Scroll Track: 300vh tall to allow scrolling through 3 steps
    // 'snap-y snap-mandatory' creates the physical snap effect
    <section 
      ref={containerRef} 
      className="relative w-full h-[300vh] bg-white snap-y snap-mandatory"
    >
      
      {/* 2. The Sticky Visual Layer: Stays locked to the screen while you scroll the track */}
      <div className="sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center">
        
        {/* --- VISUAL CONTENT START --- */}
        <div className="relative w-full h-full flex items-center justify-center">
          
          {/* A. Background Text Layer (Dark Brown) */}
          <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
            <div className="relative overflow-hidden h-[120px] md:h-[200px] w-full flex items-center justify-center">
              {phrases.map((phrase, idx) => (
                <h1
                  key={`bg-${idx}`}
                  className={`absolute text-[#2C1810] transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] whitespace-nowrap
                  ${idx === currentIndex 
                    ? 'translate-y-0 opacity-100 blur-0 scale-100' 
                    : idx < currentIndex 
                      ? '-translate-y-full opacity-0 blur-sm scale-95' 
                      : 'translate-y-full opacity-0 blur-sm scale-95'}`}
                  style={{
                    fontSize: 'clamp(3rem, 10vw, 8.75rem)',
                    fontWeight: 600,
                    letterSpacing: '-0.04em',
                  }}
                >
                  {phrase}
                </h1>
              ))}
            </div>
          </div>

          {/* B. The Image Mask Layer */}
          <div className="relative z-20 w-[280px] h-[420px] md:w-[400px] md:h-[600px] overflow-hidden rounded-[2.5rem] flex items-center justify-center shadow-2xl transition-transform duration-700">
            {/* Images fading in/out based on scroll index */}
            {images.map((img, idx) => (
              <div
                key={`img-${idx}`}
                className={`absolute inset-0 transition-opacity duration-700 ease-in-out bg-[#FF6B00] ${idx === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
              >
                <Image
                  src={img}
                  alt="Emotional context"
                  fill
                  priority={idx === 0} // Load first image immediately
                  className="object-cover"
                  sizes="(max-width: 768px) 280px, 400px"
                />
              </div>
            ))}

            {/* C. The Punch-through Text Layer (White) - mix-blend-difference */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none mix-blend-difference overflow-hidden z-20">
              {phrases.map((phrase, idx) => (
                <h1
                  key={`fg-${idx}`}
                  className={`absolute text-white transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] whitespace-nowrap
                  ${idx === currentIndex 
                    ? 'translate-y-0 opacity-100' 
                    : idx < currentIndex 
                      ? '-translate-y-full opacity-0' 
                      : 'translate-y-full opacity-0'}`}
                  style={{
                    fontSize: 'clamp(3rem, 10vw, 8.75rem)',
                    fontWeight: 600,
                    letterSpacing: '-0.04em',
                  }}
                >
                  {phrase}
                </h1>
              ))}
            </div>
          </div>
        </div>
        {/* --- VISUAL CONTENT END --- */}

      </div>

      {/* 3. The Invisible Snap Triggers: These create the physical scroll space */}
      {/* We have 3 'h-screen' divs. As you scroll past them, the sticky background updates. */}
      <div className="absolute top-0 w-full h-full pointer-events-none">
         <div className="h-screen w-full snap-start" /> {/* Triggers Index 0 */}
         <div className="h-screen w-full snap-start" /> {/* Triggers Index 1 */}
         <div className="h-screen w-full snap-start" /> {/* Triggers Index 2 */}
      </div>

    </section>
  );
};

export default Preloader;