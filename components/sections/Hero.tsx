"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Globe } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative flex items-center min-h-screen pt-20 pb-12 overflow-hidden">
      
      {/* Background Glows (Matches the real site's ambient light) */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full -z-10" />

      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* LEFT COLUMN: Text Content */}
        <div className="text-left z-10">
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-primary text-sm font-medium mb-6"
          >
            <Globe className="w-4 h-4" />
            <span>Join the DePIN Revolution</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-tight"
          >
            Earn <span className="text-primary">Tokens</span> <br />
            While You Sleep.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg text-gray-400 mb-8 max-w-xl"
          >
            Auto-mining made easy. Install the UpRock AI Companion and start earning rewards for your unused bandwidth instantly.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button className="flex items-center justify-center gap-2 px-8 py-4 bg-primary text-black font-bold rounded-xl hover:bg-primary/90 transition-transform hover:scale-105">
              <Download className="w-5 h-5" />
              Download Beta
            </button>
            
            <button className="flex items-center justify-center gap-2 px-8 py-4 bg-white/5 text-white font-medium rounded-xl border border-white/10 hover:bg-white/10 transition-all">
              View Roadmap
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: The "Phone" Mockup */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          {/* This represents the phone/app interface from the real site */}
          <div className="relative z-10 w-full aspect-square max-w-md mx-auto bg-gradient-to-br from-white/10 to-transparent backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-2xl">
            {/* Mock UI Elements */}
            <div className="w-full h-full bg-black/40 rounded-2xl flex items-center justify-center border border-white/5">
              <div className="text-center">
                <p className="text-gray-500 text-sm mb-2">Current Balance</p>
                <p className="text-4xl font-bold text-primary">1,240 UPT</p>
                <div className="mt-4 flex gap-2 justify-center">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"/>
                  <span className="text-xs text-green-500">Mining Active</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Decorative Elements behind the phone */}
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/30 rounded-full blur-2xl" />
        </motion.div>

      </div>
    </section>
  );
}