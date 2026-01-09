"use client";

import React from 'react';
import Image from 'next/image';

// --- DATA ---
const specs = [
  {
    category: "Form factor",
    items: [
      "Miniature brooch (60x40x10 mm)",
      "Magnetic attachment to clothing",
      "Weight up to 50 g"
    ]
  },
  {
    category: "Display",
    items: [
      "No visible screen, e-ink type display",
      "Hidden matte display for auxiliary indications only"
    ]
  },
  {
    category: "Audio",
    items: [
      "Noise-canceling microphone",
      "Ultra-directional speaker with counterbalance for sound privacy"
    ]
  },
  {
    category: "Connectivity",
    items: [
      "Bluetooth 5.2",
      "Wi-Fi 6 (802.11ax)",
      "eSIM support / synchronization with smartphone"
    ]
  },
  {
    category: "AI Features",
    items: [
      "Neural model trained on data from open psychological support lines",
      "Emotional tone recognition",
      "Real-time responsive suggestions and replies",
      "Integration with conversation history"
    ]
  },
  {
    category: "Privacy and Security",
    items: [
      "Full data encryption",
      "Partial on-device processing",
      "Anonymous conversation mode"
    ]
  },
  {
    category: "Battery",
    items: [
      "Battery life up to 48 hours",
      "Charging: USB-C / magnetic contact dock"
    ]
  }
];

export default function Specifications() {
  const gifUrl = "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/61561567-aff4-4b45-b675-75315b7ca1b9-companion-uprock-pro/assets/images/gif_product-12.gif";

  return (
    // UPDATED: Removed 'py-20' and added 'pb-20' so there is NO padding at the top.
    <section id="specifications" className="relative w-full bg-[#FAFAFA] text-[#2c1810] pb-20">
      
      <div className="container mx-auto px-4 md:px-8 flex flex-col lg:flex-row">
        
        {/* --- LEFT COLUMN (Sticky Title & MASSIVE GIF) --- */}
        {/* Added 'pt-20' here so the Title doesn't hit the ceiling, but the right side will. */}
        <div className="w-full lg:w-1/2 h-screen sticky top-0 flex flex-col pt-20 pb-10 pr-0 lg:pr-10 z-10 pointer-events-none lg:pointer-events-auto">
          
          {/* 1. TITLE */}
          <h2 className="text-[10vw] lg:text-[5rem] font-bold tracking-tighter leading-none mb-4 text-center lg:text-left text-[#2c1810] shrink-0">
            Specifications
          </h2>

          {/* 2. GIF CONTAINER */}
          <div className="flex-grow relative w-full flex items-center justify-center">
             <div className="relative w-full h-full max-h-[650px]">
                <Image 
                  src={gifUrl} 
                  alt="Rotating Companion Device" 
                  fill
                  className="object-contain"
                  priority
                  unoptimized 
                />
             </div>
          </div>
        </div>

        {/* --- RIGHT COLUMN (Clean Folder Stack) --- */}
        <div className="w-full lg:w-1/2 flex flex-col relative pb-[20vh]">
          {specs.map((spec, index) => (
            <div
              key={index}
              className={`sticky overflow-hidden transition-transform duration-500
                ${index % 2 === 0 ? 'bg-[#FFE600]' : 'bg-white'} 
              `}
              style={{
                // UPDATED STACK LOGIC:
                // Start at 0px (top of screen) + index offset
                // This ensures the first card touches the very top.
                top: `${index * 110}px`, 
                minHeight: '80vh', 
                zIndex: index + 1,
                boxShadow: '0 -10px 40px rgba(0,0,0,0.03)' 
              }}
            >
              <div className="p-8 md:p-12 flex flex-col h-full">
                
                {/* Header */}
                <div className="flex items-center justify-between mb-6 md:mb-8">
                   <h3 className="text-[2rem] md:text-[3rem] font-bold leading-none tracking-tight">
                    {spec.category}
                  </h3>
                  <div className="w-2.5 h-2.5 rounded-full bg-[#2c1810] opacity-20" />
                </div>

                {/* Content */}
                <ul className="space-y-4 md:space-y-5 mt-2">
                  {spec.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-4">
                      <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#2c1810] shrink-0 opacity-40" />
                      <span className="text-[1rem] md:text-[1.15rem] font-medium leading-relaxed opacity-80 max-w-lg">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}