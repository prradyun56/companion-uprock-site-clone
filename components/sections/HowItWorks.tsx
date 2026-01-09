"use client";

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';

// --- ASSETS ---
const iphoneFrame = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/61561567-aff4-4b45-b675-75315b7ca1b9-companion-uprock-pro/assets/images/iphone_img-13.png";

// User Provided Images
const imgTurnOn = "https://companion.uprock.pro/thumb/2/VE4cCfMrWmd-klJJbZTXFg/198r382/d/chatgpt_image_29_iyun_2025_g_15_11_17-photoroom_3.png";
const imgSync = "https://companion.uprock.pro/thumb/2/RqXzNIYKhun0Rgjp9-kohw/489r357/d/companion_front.png";
const imgProfile = "https://companion.uprock.pro/thumb/2/F-i0YOzl_zhIgq0lBv39iw/636r654/d/profile_img.png";


// --- SCREEN COMPONENTS ---

// 1. ACTIVATION (Turn On)
const ScreenActivation = () => (
  <div className="w-full h-full bg-[#FAFAFA] flex flex-col items-center justify-start relative px-6 overflow-hidden pt-24">
    <div className="absolute top-1/4 w-64 h-64 bg-orange-400/10 rounded-full blur-3xl pointer-events-none" />
    
    <div className="z-10 flex flex-col items-center">
        <h3 className="text-3xl font-bold text-[#2C1810] mb-3 text-center tracking-tight">Turn on your device</h3>
        <p className="text-[#5E4B43] text-center text-base font-medium max-w-[220px] leading-relaxed">Hold the button and wait for an animation on screen</p>
    </div>
    
    <div className="relative w-40 h-64 flex items-center justify-center mt-12">
        <div className="relative w-full h-full z-10">
            <Image src={imgTurnOn} alt="Device Side View" fill className="object-contain" />
        </div>
        
        <div className="absolute right-4 top-[45%] w-10 h-10 z-20">
            <motion.div 
                animate={{ scale: [1, 1.8, 1], opacity: [0.6, 0, 0.6] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute inset-0 bg-orange-500 rounded-full blur-md"
            />
            <div className="absolute inset-0 m-auto w-2.5 h-2.5 bg-orange-500 rounded-full shadow-[0_0_10px_rgba(255,107,0,0.8)]" />
        </div>
    </div>
     <div className="absolute bottom-10 w-full px-6">
        <button className="w-full bg-[#FF6B00] text-white py-4 rounded-2xl font-bold shadow-lg opacity-50 cursor-not-allowed">Next</button>
    </div>
  </div>
);

// 2. SYNC
const ScreenSync = () => (
  <div className="w-full h-full bg-[#FAFAFA] flex flex-col items-center justify-between relative px-6 pt-24 pb-12 overflow-hidden">
     <div className="text-center w-full z-10">
        <h3 className="text-3xl font-bold text-[#2C1810] mb-2 tracking-tight leading-tight">Sync with the app</h3>
        <p className="text-[#5E4B43] text-sm font-medium max-w-[220px] mx-auto leading-relaxed">
            Bring the device close to the phone and wait for sound
        </p>
     </div>

     <div className="relative w-48 h-48 flex items-center justify-center my-auto">
        {/* Soft Orange Glow Background */}
        <motion.div 
           animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
           transition={{ duration: 3, repeat: Infinity }}
           className="absolute inset-0 bg-gradient-to-tr from-orange-300 to-yellow-200 rounded-[2.5rem] blur-2xl opacity-60"
        />
        <div className="relative w-full h-full z-10 rounded-[2rem] overflow-hidden shadow-sm bg-white/50 backdrop-blur-sm border border-white/50 p-4">
             <Image src={imgSync} alt="Device Front View" fill className="object-contain p-2" />
        </div>
     </div>

     <div className="w-full z-10">
         <button className="w-full bg-[#FF6B00] text-white py-4 rounded-2xl font-bold shadow-lg shadow-orange-500/20 active:scale-95 transition-transform">
            Next
         </button>
     </div>
  </div>
);

// 3. PERSONALIZATION - ADDED GLOW
const ScreenPersonalization = () => (
  <div className="w-full h-full bg-[#FAFAFA] flex flex-col px-6 pt-24 relative overflow-hidden">
     
     {/* NEW: Soft Orange Glow Background */}
     <motion.div 
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3], rotate: [0, -5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[20%] left-[10%] right-[10%] bottom-[30%] bg-gradient-to-br from-orange-200/50 via-yellow-100/40 to-orange-50/30 rounded-full blur-[80px] pointer-events-none z-0"
     />

     {/* Content Wrapper (z-10) */}
     <div className="relative z-10 flex flex-col flex-grow">
         <h3 className="text-3xl font-bold text-[#2C1810] mb-2 tracking-tight">Personalize</h3>
         <p className="text-[#5E4B43] text-sm mb-8 font-medium">Choose a voice and name for your companion</p>
         
         <div className="space-y-6 w-full flex-grow">
            {/* Name Input */}
            <div>
                <label className="text-sm font-bold text-[#2C1810] mb-3 block">Enter name</label>
                <div className="w-full bg-white/80 backdrop-blur-sm px-4 py-4 rounded-xl border-2 border-gray-100 text-[#2C1810] font-bold text-lg shadow-sm">
                    Companion
                </div>
            </div>

            {/* Voice Selection */}
            <div>
                <label className="text-sm font-bold text-[#2C1810] mb-3 block">Choose voice</label>
                <div className="flex gap-3 h-14">
                    <button className="flex-1 bg-white/80 backdrop-blur-sm text-[#2C1810] rounded-xl border-2 border-gray-100 font-bold text-lg shadow-sm">Female</button>
                    <button className="flex-1 bg-[#FF6B00] text-white rounded-xl font-bold text-lg shadow-md">Male</button>
                </div>
            </div>

            {/* Tone Slider (Visual Only) */}
            <div>
                 <label className="text-sm font-bold text-[#2C1810] mb-3 block">Correct a voice tone</label>
                 <div className="relative h-2 bg-gray-200/80 rounded-full mt-4 mx-1">
                     <div className="absolute left-0 top-0 h-full w-[30%] bg-[#FF6B00] rounded-full"></div>
                     <div className="absolute left-[30%] top-1/2 -translate-y-1/2 w-6 h-6 bg-[#FF6B00] border-[3px] border-white rounded-full shadow-md"></div>
                 </div>
            </div>
         </div>
     </div>

      {/* Next Button */}
     <div className="mb-10 z-10 relative">
         <button className="w-full bg-[#FF6B00] text-white py-4 rounded-2xl font-bold text-lg shadow-lg shadow-orange-500/20">Next</button>
     </div>
  </div>
);

// 4. COMMUNICATION - ADDED GLOW
const ScreenCommunication = () => (
  <div className="w-full h-full bg-[#FAFAFA] flex flex-col pt-24 relative px-5 overflow-hidden">
    
    {/* NEW: Soft Orange Glow Background */}
    <motion.div 
        animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[10%] left-[5%] right-[5%] h-[60%] bg-gradient-to-t from-orange-100/40 via-yellow-50/30 to-transparent rounded-full blur-[60px] pointer-events-none z-0"
    />

    <h3 className="text-lg font-bold text-[#2C1810] mb-6 tracking-tight text-center w-full relative z-10">Reassurance</h3>
    
    <div className="space-y-6 flex flex-col h-full pb-8 overflow-hidden relative z-10">
        {/* User Msg 1 */}
        <motion.div 
          initial={{ opacity: 0, y: 10, scale: 0.95 }} 
          animate={{ opacity: 1, y: 0, scale: 1 }} 
          className="self-end bg-[#2C1810] text-[#FAFAFA] p-5 rounded-[24px] rounded-tr-sm max-w-[85%] text-[15px] leading-relaxed shadow-sm font-medium"
        >
            Sometimes I feel like I'm stuck. I do everything I'm supposed to, but I still feel like I'm not moving forward.
        </motion.div>

        {/* AI Msg */}
        <motion.div 
           initial={{ opacity: 0, y: 10, scale: 0.95 }} 
           animate={{ opacity: 1, y: 0, scale: 1 }} 
           transition={{ delay: 0.4 }}
           className="self-start bg-[#FFF9C4]/90 backdrop-blur-sm text-[#2C1810] p-5 rounded-[24px] rounded-tl-sm max-w-[90%] text-[15px] leading-relaxed shadow-sm relative mt-2 font-medium border border-yellow-100"
        >
            I hear you. That feeling can be really heavy. But you're not alone — I'm here with you, and together we'll find a way through it.
        </motion.div>

         {/* User Msg 2 */}
         <motion.div 
          initial={{ opacity: 0, y: 10, scale: 0.95 }} 
          animate={{ opacity: 1, y: 0, scale: 1 }} 
          transition={{ delay: 1.2 }}
          className="self-end bg-[#2C1810] text-[#FAFAFA] p-5 rounded-[24px] rounded-tr-sm max-w-[85%] text-[15px] leading-relaxed shadow-sm font-medium"
        >
            Thank you. It's just that sometimes I lack confidence.
        </motion.div>
    </div>
  </div>
);

// 5. PROFILE - WITH GLOW
const ScreenProfile = () => (
  <div className="w-full h-full bg-[#FAFAFA] relative overflow-hidden flex flex-col items-center pt-20">
     
     {/* Soft Orange Glow Background */}
     <motion.div 
        animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.7, 0.4], rotate: [0, 5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[10%] left-[5%] right-[5%] bottom-[20%] bg-gradient-to-tr from-orange-200 via-yellow-100 to-orange-50 rounded-full blur-[70px] pointer-events-none z-0 opacity-60"
     />
     
     <div className="w-full px-8 pb-4 z-10">
        <h3 className="text-[2.5rem] font-bold text-[#2C1810] mb-2 leading-none">Profile</h3>
        <p className="text-sm text-[#5E4B43] font-medium leading-relaxed max-w-[240px]">
            The companion summarizes conversations into personal insights and gradually fills a dynamic user map with evolving archetypes
        </p>
     </div>
     
     <div className="relative w-full flex-grow px-0 pb-0 z-10">
        <div className="relative w-full h-full">
            <Image src={imgProfile} alt="Profile Map" fill className="object-contain object-bottom" />
        </div>
     </div>
  </div>
);

// --- STEPS DATA ---
const steps = [
  {
    id: "01",
    label: "Activation",
    title: "Turn on your device",
    Screen: ScreenActivation
  },
  {
    id: "02",
    label: "Sync",
    title: "Sync with the app",
    Screen: ScreenSync
  },
  {
    id: "03",
    label: "Personalization",
    title: "Customize your friend",
    Screen: ScreenPersonalization
  },
  {
    id: "04",
    label: "Communication",
    title: "Start sharing",
    Screen: ScreenCommunication
  },
  {
    id: "05",
    label: "Insights",
    title: "View your profile",
    Screen: ScreenProfile
  }
];

export default function HowItWorks() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const step = Math.min(Math.floor(latest * steps.length), steps.length - 1);
    setActiveStep(step);
  });

  return (
    <section id="how-it-works" ref={containerRef} className="relative w-full h-[500vh] bg-white">
      
      {/* --- STICKY VIEWPORT --- */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-center">
        
        {/* HEADER */}
        <div className="absolute top-8 w-full text-center z-20">
             <h2 className="text-[#2C1810] font-bold text-[3.5rem] md:text-[5rem] tracking-tighter leading-none">
                How does it work?
             </h2>
        </div>

        <div className="container mx-auto px-6 h-full flex items-center relative max-w-[1400px] mt-16">
            
            <div className="grid grid-cols-12 gap-4 w-full items-center h-[600px]">
                
                {/* 1. LEFT: Floating Number */}
                <div className="col-span-2 hidden md:flex flex-col items-start justify-center h-full relative">
                   <AnimatePresence mode="wait">
                        <motion.span 
                           key={activeStep}
                           initial={{ opacity: 0, y: 20, scale: 0.9 }}
                           animate={{ opacity: 1, y: 0, scale: 1 }}
                           exit={{ opacity: 0, y: -20, scale: 0.9 }}
                           transition={{ duration: 0.4, ease: "easeOut" }}
                           className="text-[10rem] font-bold text-[#2C1810] opacity-[0.08] leading-none font-display absolute left-0"
                        >
                            {steps[activeStep].id}
                        </motion.span>
                   </AnimatePresence>
                </div>

                {/* 2. CENTER: Phone */}
                <div className="col-span-12 md:col-span-5 flex justify-center relative z-30">
                    <div className="relative w-[340px] h-[680px] flex-shrink-0">
                        
                        {/* Frame */}
                        <div className="absolute inset-0 z-30 pointer-events-none">
                            <Image src={iphoneFrame} alt="iPhone Frame" fill className="object-contain drop-shadow-2xl" priority unoptimized />
                        </div>

                        {/* Screen Content */}
                        <div className="absolute top-[2%] left-[3.5%] w-[93%] h-[96%] bg-[#FAFAFA] rounded-[48px] overflow-hidden z-20">
                            
                            {/* TOP SEGMENTED BAR */}
                            <div className="absolute top-14 left-0 right-0 px-8 flex gap-1.5 z-50">
                                {steps.map((_, i) => (
                                    <div 
                                        key={i} 
                                        className={`h-1 flex-1 rounded-full transition-all duration-500 ${
                                            i <= activeStep ? 'bg-[#FF6B00]' : 'bg-[#2C1810]/10'
                                        }`} 
                                    />
                                ))}
                            </div>

                            {/* SCREEN TRANSITION */}
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeStep}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="w-full h-full"
                                >
                                    {React.createElement(steps[activeStep].Screen)}
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>

                {/* 3. RIGHT: Text & Navigation */}
                <div className="col-span-12 md:col-span-5 flex flex-col justify-center pl-0 md:pl-20 relative z-30 h-full">
                    
                    {/* Active Step Description */}
                    <div className="mb-12 relative">
                        <AnimatePresence mode="wait">
                            <motion.h3
                                key={activeStep}
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -15 }}
                                transition={{ duration: 0.4, ease: "easeOut" }}
                                className="text-[2.25rem] md:text-[2.75rem] leading-[1.1] font-bold text-[#2C1810] tracking-tight"
                            >
                                {steps[activeStep].title}
                            </motion.h3>
                        </AnimatePresence>
                    </div>

                    {/* Navigation List */}
                    <div className="flex flex-col gap-7 relative">
                        {steps.map((step, index) => (
                            <div key={index} className="relative flex items-center">
                                {/* Active Indicator Line */}
                                {index === activeStep && (
                                    <motion.div 
                                        layoutId="activeIndicator"
                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                        className="absolute -left-6 top-1/2 -translate-y-1/2 w-1 h-6 bg-[#FF6B00] rounded-full"
                                    />
                                )}
                                
                                <button
                                    className={`text-left text-xl font-bold transition-all duration-300 ${
                                        index === activeStep ? 'text-[#FF6B00]' : 'text-gray-300 hover:text-gray-400'
                                    }`}
                                >
                                    {step.label}
                                </button>
                            </div>
                        ))}
                    </div>

                </div>

            </div>
        </div>
      </div>

    </section>
  );
}