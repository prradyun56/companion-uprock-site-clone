"use client";

import { motion } from "framer-motion";
import { Zap, Shield, Globe, Cpu, Wifi, Database } from "lucide-react";

const items = [
  { name: "Fast Speeds", icon: Zap },
  { name: "Secure Network", icon: Shield },
  { name: "Global Access", icon: Globe },
  { name: "AI Powered", icon: Cpu },
  { name: "Passive Income", icon: Wifi },
  { name: "DePIN Tech", icon: Database },
];

export default function LogoMarquee() {
  return (
    <div className="relative w-full py-10 overflow-hidden bg-background/50 border-y border-white/5">
      
      {/* Gradient masks to fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10" />

      {/* The Scrolling Track */}
      <div className="flex">
        {/* We render the list twice to create the infinite loop effect */}
        {[...Array(2)].map((_, i) => (
          <motion.div
            key={i}
            className="flex flex-shrink-0 gap-16 px-8"
            initial={{ x: 0 }}
            animate={{ x: "-100%" }}
            transition={{
              duration: 20, // Speed: Higher = Slower
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {items.map((item, index) => (
              <div key={index} className="flex items-center gap-2 text-gray-400">
                <item.icon className="w-6 h-6 text-primary" />
                <span className="text-lg font-semibold uppercase tracking-wider">
                  {item.name}
                </span>
              </div>
            ))}
          </motion.div>
        ))}
      </div>
    </div>
  );
}