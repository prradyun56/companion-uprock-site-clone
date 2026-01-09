"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';

// --- YOUR ASSETS ---
const img1 = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/61561567-aff4-4b45-b675-75315b7ca1b9-companion-uprock-pro/assets/images/evernote1_img-8.webp";
const img2 = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/61561567-aff4-4b45-b675-75315b7ca1b9-companion-uprock-pro/assets/images/evernote2_img-9.webp";
const img3 = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/61561567-aff4-4b45-b675-75315b7ca1b9-companion-uprock-pro/assets/images/evernote3_img-10.webp";
const img4 = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/61561567-aff4-4b45-b675-75315b7ca1b9-companion-uprock-pro/assets/images/evernote4_img-11.webp";

// --- DATA ---
const cards = [
  {
    text: "For those experiencing Loneliness and Social Isolation:",
    img: img4, 
  },
  {
    text: "For those who are dealing with Stress and Anxiety:",
    img: img3, 
  },
  {
    text: "For those experiencing Emotional Difficulties and Crises:",
    img: img1, 
  },
  {
    text: "For those who Value Anonymity and Confidentiality:",
    img: img2, 
  },
];

export default function CompanionForEveryone() {
  const targetRef = useRef<HTMLDivElement>(null);

  // 1. Track Scroll
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // 2. Horizontal Movement
  // Moves cards all the way across the screen
  const x = useTransform(scrollYProgress, [0, 1], ["60%", "-95%"]);

  // 3. TILT ANIMATION LOGIC 🌊
  const rotatePattern1 = useTransform(scrollYProgress, [0, 0.5, 1], [-8, 8, -8]);
  const rotatePattern2 = useTransform(scrollYProgress, [0, 0.5, 1], [8, -8, 8]);

  return (
    <section ref={targetRef} className="relative h-[350vh] bg-[#FAFAFA]">
      
      <div className="sticky top-0 flex h-screen items-center overflow-hidden py-20">
        
        {/* A. Title (Pinned & Centered) */}
        <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
          <h2 className="text-[7vw] font-bold text-[#FF6B00] text-center leading-none tracking-tighter whitespace-nowrap px-4">
            Companion is for Everyone
          </h2>
        </div>

        {/* B. The Glass Cards */}
        <motion.div 
          style={{ x }} 
          className="flex gap-12 md:gap-20 pl-[10vw] items-center z-20 h-full mt-24"
        >
          {cards.map((card, index) => {
            const rotation = index % 2 === 0 ? rotatePattern1 : rotatePattern2;

            return (
              <motion.div 
                key={index}
                style={{ rotate: rotation }} 
                // GLASS UPDATE: 
                // Changed 'bg-white/85' to 'bg-white/60' for more transparency.
                // Kept 'backdrop-blur-md' to blur the text behind slightly for readability.
                className="relative h-[500px] w-[360px] md:h-[600px] md:w-[480px] flex-shrink-0 flex flex-col rounded-[3rem] bg-white/60 backdrop-blur-md p-6 shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-white/20"
              >
                
                {/* 1. TEXT ON TOP */}
                <div className="mb-6 px-2 pt-2">
                  <h3 className="text-[2rem] md:text-[2.5rem] font-bold text-[#2C1810] leading-[1.1] tracking-tight">
                    {card.text}
                  </h3>
                </div>

                {/* 2. IMAGE ON BOTTOM */}
                <div className="relative w-full flex-grow rounded-[2rem] overflow-hidden bg-gray-100/50">
                  <Image 
                    src={card.img} 
                    alt="Mood Abstract" 
                    fill 
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>

              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}