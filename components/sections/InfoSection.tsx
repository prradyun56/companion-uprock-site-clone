"use client";

import { motion } from "framer-motion";
import Image, { StaticImageData } from "next/image";
import ChatBubble from "../ui/ChatBubble";
import clsx from "clsx";

// Define the structure for a chat bubble
interface BubbleData {
  text: string;
  variant: "yellow" | "light";
  align: "left" | "right";
}

interface InfoSectionProps {
  title: string;
  description: string;
  imageSrc: string | StaticImageData; // <--- Allow 'string' here!
  imageAlt: string;
  imageSide?: "left" | "right";
  bubbles: BubbleData[];
}

export default function InfoSection({
  title,
  description,
  imageSrc,
  imageAlt,
  imageSide = "left",
  bubbles,
}: InfoSectionProps) {
  return (
    <section className="relative py-24 bg-light-bg overflow-hidden">
      <div className="container mx-auto px-6">
        <div
          className={clsx(
            "grid grid-cols-1 lg:grid-cols-2 gap-16 items-center",
            // If image is on the right, swap the grid order on desktop
            imageSide === "right" && "lg:rtl"
          )}
        >
          {/* --- IMAGE COLUMN --- */}
          <motion.div
            initial={{ opacity: 0, x: imageSide === "left" ? -100 : 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            // Reset RTL for the image itself so it doesn't flip
            className={clsx("relative h-[600px] rounded-3xl overflow-hidden shadow-2xl", imageSide === "right" && "lg:ltr")}
          >
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </motion.div>

          {/* --- TEXT CONTENT COLUMN --- */}
          <div className={clsx("flex flex-col justify-center", imageSide === "right" && "lg:ltr")}>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-6xl md:text-8xl font-bold text-orange-text mb-6 tracking-tight">
                {title}
              </h2>
              <p className="text-xl text-brown-text mb-12 max-w-lg leading-relaxed">
                {description}
              </p>
            </motion.div>

            {/* --- CHAT BUBBLES --- */}
            <div className="space-y-6">
              {bubbles.map((bubble, index) => (
                <ChatBubble
                  key={index}
                  text={bubble.text}
                  variant={bubble.variant}
                  align={bubble.align}
                  delay={index + 1} // Stagger the animations
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}