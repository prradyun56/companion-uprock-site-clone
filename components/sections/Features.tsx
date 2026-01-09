"use client";

import { motion } from "framer-motion";
import { Gauge, Lock, Coins, BarChart3, Globe2, Bot } from "lucide-react";

const features = [
  {
    icon: Gauge,
    title: "Lightning Fast",
    desc: "Optimized for minimal latency and maximum performance on any device.",
  },
  {
    icon: Lock,
    title: "Bank-Grade Security",
    desc: "Your data is encrypted end-to-end. We never sell your personal browsing history.",
  },
  {
    icon: Coins,
    title: "Real-Time Rewards",
    desc: "Watch your token balance grow in real-time as you contribute to the network.",
  },
  {
    icon: BarChart3,
    title: "Deep Analytics",
    desc: "Track your earnings, uptime, and network contribution with detailed charts.",
  },
  {
    icon: Globe2,
    title: "Global Infrastructure",
    desc: "Join a decentralized network spanning over 150+ countries worldwide.",
  },
  {
    icon: Bot,
    title: "AI Companion",
    desc: "Get personalized insights and automated assistance powered by advanced AI.",
  },
];

export default function Features() {
  return (
    <section id="features" className="relative py-24 px-4 bg-surface/50">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">
            Why Choose UpRock?
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            We are building the first decentralized AI data network. Here is what makes us different.
          </p>
        </div>

        {/* The Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} // Animates only the first time you scroll to it
              transition={{ delay: index * 0.1 }} // Staggered delay for a cool effect
              className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/50 transition-colors group"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}