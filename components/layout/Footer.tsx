"use client";

import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full bg-white pt-20 pb-10 overflow-hidden border-t border-gray-100">
      <div className="container mx-auto px-10 max-w-[1400px]">
        
        {/* Pre-order Call to Action Section */}
        <div className="flex flex-col items-center mb-40 text-center">
          <div className="mb-10 max-w-2xl">
            <p className="text-[#5E4B43] text-[20px] leading-[1.4] mb-8">
              Companion is a personal AI device that learns thousands of conversations from different people with an open line of psychological support.
            </p>
          </div>
          
          <button
            className="inline-flex items-center justify-center bg-[#FF6B00] text-white px-12 py-5 rounded-full text-[18px] font-medium transition-transform hover:scale-105 active:scale-95"
          >
            Pre-order
          </button>
        </div>

        {/* Massive Logo Section */}
        <div className="relative w-full overflow-hidden flex justify-center items-center">
          <h2 className="text-[22vw] leading-[0.8] font-semibold tracking-[-0.05em] text-[#2C1810] mb-[-0.1em] select-none pointer-events-none">
            companion
          </h2>
        </div>

        {/* Sub-footer / Credits */}
        <div className="mt-12 flex flex-col md:flex-row justify-between items-center text-[#5E4B43] text-[14px] font-medium tracking-tight">
          <div className="flex gap-8 mb-4 md:mb-0">
            <a href="#" className="hover:text-[#FF6B00] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#FF6B00] transition-colors">Terms of Use</a>
          </div>
          
          <div className="flex items-center gap-2">
            <span>Designed by</span>
            <button 
              className="text-[#2C1810] hover:text-[#FF6B00] transition-colors font-semibold uppercase"
            >
              UpRock
            </button>
          </div>
          
          <div className="mt-4 md:mt-0 opacity-50">
            © {new Date().getFullYear()} Companion. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;