"use client";

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

// --- Reusable Sticky Card Component ---
interface StickyCardProps {
  index: number;
  title: string;
  desc: string;
  videoSrc: string;
  bubbles: React.ReactNode;
  layout: "text-left" | "text-right"; // Re-added this prop
}

const StickyCard = ({ index, title, desc, videoSrc, bubbles, layout }: StickyCardProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // 1. Track Scroll Progress
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // 2. Fluid Physics
  const smoothProgress = useSpring(scrollYProgress, {
    mass: 0.1,
    stiffness: 100,
    damping: 20,
    restDelta: 0.001
  });

  // --- TRANSFORMS ---
  const yTextExit = useTransform(smoothProgress, [0.6, 1], ["0%", "100%"]);
  const yVideoExit = useTransform(smoothProgress, [0.6, 1], ["0%", "-100%"]);
  
  // Bubble Physics
  const bubbleScale = useTransform(smoothProgress, [0, 0.2, 0.8, 1], [0.8, 1, 1, 0.8]);
  const bubbleOpacity = useTransform(smoothProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const bubbleY = useTransform(smoothProgress, [0, 0.2, 0.8, 1], [50, 0, 0, 50]);

  // Master Fade
  const opacityExit = useTransform(smoothProgress, [0.9, 1], [1, 0]);

  return (
    <div ref={containerRef} className="h-[150vh] w-full relative snap-start">
      
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden bg-white">
        
        <motion.div 
          style={{ opacity: opacityExit }} 
          // CONDITIONAL LAYOUT: If 'text-right', we reverse the flex row (Video moves left, Text moves right)
          className={`relative w-full h-full flex flex-col md:flex-row ${layout === "text-right" ? "md:flex-row-reverse" : ""} items-center max-w-[1800px] px-4 md:px-10 gap-10`}
        >

          {/* --- TEXT SIDE --- */}
          <motion.div 
            style={{ y: yTextExit }} 
            className="w-full md:w-2/5 p-8 md:px-16 flex flex-col justify-center h-full z-10"
          >
            <h4 className="text-[60px] md:text-[90px] font-bold text-[#FF6B00] mb-6 tracking-tighter leading-none">
              {title}
            </h4>
            <p className="text-[22px] md:text-[28px] text-[#5E4B43] leading-[1.3] font-medium mb-12">
              {desc}
            </p>
            
            <motion.div 
              style={{ scale: bubbleScale, opacity: bubbleOpacity, y: bubbleY }}
              className="w-full max-w-lg origin-left"
            >
              {bubbles}
            </motion.div>
          </motion.div>

          {/* --- VIDEO SIDE --- */}
          <motion.div 
            style={{ y: yVideoExit }}
            className="w-full md:w-3/5 h-[100vh] relative flex items-center justify-center"
          >
            <div className="w-full h-full rounded-xl overflow-hidden transform transition-transform duration-700 hover:scale-[1.01]">
              <video 
                src={videoSrc} 
                className="w-full h-full object-contain" 
                autoPlay 
                muted 
                loop 
                playsInline 
              />
            </div>
          </motion.div>

        </motion.div>
      </div>
    </div>
  );
};


// --- Main Component ---
export default function AssistanceScroll() {
  return (
    <section id="assistance" className="w-full bg-white relative">
      
      <div className="pt-20 text-center bg-white">
        <h5 className="text-[18px] font-bold text-[#5E4B43] uppercase tracking-widest">
          How can a companion help?
        </h5>
      </div>

      <div className="flex flex-col">
        
        {/* CARD 1: LISTEN (Text Left) */}
        <StickyCard 
          index={1}
          title="Listen"
          desc="The Companion actively listens, analyzes your words, and understands your emotional state."
          videoSrc="https://video.srv18.com/v/mp4/bcb3a791a2230e65c4b452eae5bbc005/1920"
          layout="text-left"
          bubbles={
            <>
              <div className="bg-[#F5F5F7] p-6 rounded-[40px] rounded-tl-sm mb-4 shadow-sm text-lg text-[#2C1810]">
                I can't choose for twenty minutes. This one is nostalgia...
              </div>
              <div className="bg-[#FFF1CC] p-6 rounded-[40px] rounded-br-sm ml-auto shadow-sm text-lg text-[#2C1810]">
                You feel it subtly, you are just afraid to trust yourself.
              </div>
            </>
          }
        />

        {/* CARD 2: UNDERSTAND (Text Right / Video Left) */}
        <StickyCard 
          index={2}
          title="Understand"
          desc="Combining sight and sound to deeply understand the roots of your experience."
          videoSrc="https://video.srv18.com/v/mp4/42a3dc0ab139b87fcabf9bda782b4af0/1920"
          layout="text-right" 
          bubbles={
            <>
              <div className="bg-[#F5F5F7] p-6 rounded-[40px] rounded-tl-sm mb-4 shadow-sm text-lg text-[#2C1810]">
                I'm burnt out. I don't see the point.
              </div>
              <div className="bg-[#FFF1CC] p-6 rounded-[40px] rounded-br-sm ml-auto shadow-sm text-lg text-[#2C1810]">
                You are brave to ask. Less control means more trust.
              </div>
            </>
          }
        />

        {/* CARD 3: SUPPORT (Text Left) */}
        <StickyCard 
          index={3}
          title="Support"
          desc="Always available emotional support based on complete understanding."
          videoSrc="https://video.srv18.com/v/mp4/bdb5c424bc527c1d85469143b48db3a8/1920"
          layout="text-left"
          bubbles={
            <>
              <div className="bg-[#F5F5F7] p-6 rounded-[40px] rounded-tl-sm mb-4 shadow-sm text-lg text-[#2C1810]">
                I feel like I'm stuck. I do everything.
              </div>
              <div className="bg-[#FFF1CC] p-6 rounded-[40px] rounded-br-sm ml-auto shadow-sm text-lg text-[#2C1810]">
                I understand. We can handle it together.
              </div>
            </>
          }
        />

      </div>
    </section>
  );
}