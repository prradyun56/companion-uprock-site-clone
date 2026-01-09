"use client";

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isVisible, setIsVisible] = useState(true);
  const lastMouseY = useRef(0);

  useEffect(() => {
    const checkVisibility = () => {
      const scrollY = window.scrollY;
      const mouseY = lastMouseY.current;

      // Show if at top (scroll < 50) OR mouse is in the top 150px
      if (scrollY < 50 || mouseY < 150) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      lastMouseY.current = e.clientY;
      checkVisibility();
    };

    const handleScroll = () => {
      checkVisibility();
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    checkVisibility(); // Initial check

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // UPDATED LINKS MAPPING
  const navLinks = [
    { name: "About", href: "#solution" },          // Points to Solution.tsx
    { name: "Functions", href: "#assistance" },    // Points to AssistanceScroll.tsx
    { name: "Advantages", href: "#why-companion" },// Points to WhyCompanion.tsx
    { name: "Specifications", href: "#specifications" }, // Points to Specifications.tsx
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-8 px-4 pointer-events-none h-32">
      
      <AnimatePresence>
        {isVisible && (
          <motion.div 
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="pointer-events-auto flex items-center gap-3"
          >
            
            {/* 1. NAVIGATION LINKS (White Frosty Blocks) */}
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={(e) => handleScrollTo(e, link.href)}
                className="
                  px-6 py-3.5
                  rounded-2xl
                  bg-white/60 backdrop-blur-md
                  border border-white/40
                  text-[#2C1810] font-medium text-[15px]
                  hover:bg-white/80 transition-colors
                  shadow-sm
                "
              >
                {link.name}
              </a>
            ))}

            {/* 2. PRE-ORDER BUTTON (Yellow Block) */}
            <button className="
              px-8 py-3.5
              rounded-2xl
              bg-[#FFE600] 
              text-[#2C1810] font-medium text-[15px]
              hover:bg-[#FFD600] active:scale-95 transition-all
              shadow-sm
            ">
              Pre-order
            </button>

          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}