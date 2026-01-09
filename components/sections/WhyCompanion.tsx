"use client";

import React from 'react';

const features = [
  {
    number: "01",
    title: "Empathy",
    description: "Unlike standard virtual companions, Companion is based on a database of conversations from a professional support service. This means that it does not simply process information, but can truly listen, recognize subtle emotional signals, and offer support that is proven by real experience.",
    bg: "bg-[#FFE600]", // Vibrant Yellow
    text: "text-[#2c1810]",
  },
  {
    number: "02",
    title: "Personalization",
    description: "Companion learns from your interactions, adapting its communication style and recommendations to your individual needs and preferences. You receive support that is tailored to you, helping you grow and develop at your own pace.",
    bg: "bg-[#FFFFFF]", // Clean White
    text: "text-[#2c1810]",
  },
  {
    number: "03",
    title: "Availability",
    description: "Companion is available 24/7, at any time of the day or night. You don't have to wait for someone to be free or in the mood to listen. Support and communication are always just a click or a voice command away.",
    bg: "bg-[#FFE600]", // Back to Yellow
    text: "text-[#2c1810]",
  },
  {
    number: "04",
    title: "Confidentiality",
    description: "All your conversations with your device are processed locally or using advanced encryption methods, ensuring that your conversations with your companion remain completely private.",
    bg: "bg-[#FFFFFF]", // Back to White
    text: "text-[#2c1810]",
  }
];

export default function WhyCompanion() {
  return (
    <section id="why-companion" className="relative w-full bg-[#FAFAFA] py-24 px-4 md:px-10">
      
      {/* 1. Section Header */}
      <div className="mb-24 text-center container mx-auto">
        <h2 className="text-[3rem] md:text-[5rem] font-bold text-[#2c1810] tracking-tight leading-none">
          Why a Companion?
        </h2>
      </div>

      {/* 2. The Stack Container */}
      <div className="container mx-auto flex flex-col items-center pb-[20vh]">
        {features.map((feature, index) => (
          <div
            key={index}
            className={`sticky w-full max-w-5xl rounded-t-[3rem] overflow-hidden shadow-[-10px_-10px_30px_rgba(0,0,0,0.05),10px_10px_30px_rgba(0,0,0,0.05)] border-t border-black/5 ${feature.bg} ${feature.text}`}
            style={{
              // STACKING LOGIC (The "Tab" Effect):
              // We increase the 'top' value significantly (100px) for each card.
              // This leaves a 100px strip of the PREVIOUS card visible at the top.
              top: `${100 + index * 135}px`, 
              
              // Min-height ensures the card is tall enough to look like a folder
              minHeight: '80vh', 
              
              // Z-index ensures correct layering
              zIndex: index + 1,
            }}
          >
            <div className="p-8 md:p-12 h-full flex flex-col relative">
              
              {/* --- THE VISIBLE TAB AREA --- */}
              {/* This top section is what remains visible when the next card slides up.
                  We keep the Number and Title compact here. */}
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                
                {/* Index Number (The "Tab Label") */}
                <span className="text-[20px] md:text-[24px] font-bold opacity-50 border border-current rounded-full px-4 py-1 inline-block w-fit">
                  {feature.number}
                </span>

                {/* Title (Visible in the Tab) */}
                {/* Responsive text: smaller on scroll, big on focus */}
                <h3 className="text-[3rem] md:text-[5rem] font-bold tracking-tighter leading-[0.9] break-words">
                  {feature.title}
                </h3>
              </div>

              {/* Divider Line to separate Header from Content */}
              <div className="w-full h-[1px] bg-current opacity-10 mb-8" />

              {/* --- CONTENT AREA --- */}
              <div className="mt-4">
                <p className="text-[20px] md:text-[28px] font-medium leading-relaxed max-w-3xl opacity-80">
                  {feature.description}
                </p>
              </div>

            </div>
          </div>
        ))}
      </div>
      
    </section>
  );
}