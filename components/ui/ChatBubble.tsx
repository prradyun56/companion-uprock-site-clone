"use client";

import { motion } from "framer-motion";
import clsx from "clsx";

interface ChatBubbleProps {
  text: string;
  variant?: "yellow" | "light";
  align?: "left" | "right";
  delay?: number;
}

export default function ChatBubble({
  text,
  variant = "light",
  align = "left",
  delay = 0,
}: ChatBubbleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: delay * 0.2, ease: "easeOut" }}
      className={clsx(
        "max-w-sm p-4 rounded-2xl text-lg font-medium leading-snug mb-4 shadow-sm",
        // Choose color based on variant
        variant === "yellow"
          ? "bg-bubble-yellow text-brown-text"
          : "bg-bubble-light text-brown-text",
        // Choose alignment
        align === "right" ? "ml-auto rounded-br-none" : "mr-auto rounded-bl-none"
      )}
    >
      {text}
    </motion.div>
  );
}