"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const headline = "Find Jobs That Fit.\nNot Just Jobs That Exist.";

const container = {
  hidden: { opacity: 0 },
  visible: (i = 1) => ({
    opacity: 1,
    transition: {
      staggerChildren: 0.1, // delay between each word
      delayChildren: 0.2 * i,
    },
  }),
};

const child = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function Hero() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Email submitted:", email);
    // Handle email submission
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 sm:pt-24 pb-12 sm:pb-16 md:pb-20">
      {/* Full-bleed gradient background */}
      <div className="absolute inset-0 w-full hero-gradient">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[rgba(60,145,230,0.04)] rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[rgba(76,183,165,0.04)] rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-10 text-center w-full">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-8 sm:mb-12 md:mb-16"
        >
          <Image
            src="/assets/big_logo.webp"
            alt="Tailorec"
            width={500}
            height={120}
            className="w-full max-w-[280px] sm:max-w-[400px] md:max-w-[500px] h-auto mx-auto"
            priority
          />
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={container}
          initial="hidden"
          animate="visible"
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 leading-tight text-center px-2"
          style={{ lineHeight: '1.2' }}
        >
          {headline.split("\n").map((line, i) => (
            <span
              key={i}
              className={`block overflow-hidden ${
                i === 1
                  ? "text-gradient"
                  : "text-[var(--color-text)]"
              }`}
            >
              {line.split(" ").map((word, j) => (
                <motion.span
                  key={j}
                  variants={child}
                  className="inline-block mr-2"
                >
                  {word}
                </motion.span>
              ))}
            </span>
          ))}
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-base sm:text-lg md:text-xl lg:text-2xl text-[var(--color-muted)] mb-4 max-w-3xl mx-auto px-4"
          style={{ lineHeight: '1.65' }}
        >
          Tailored job matches, powered by AI.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-sm sm:text-base md:text-lg text-[var(--color-muted)] mb-8 sm:mb-10 md:mb-12 max-w-2xl mx-auto px-4"
          style={{ lineHeight: '1.65' }}
        >
          Tailorec is your AI-powered career companion that understands your
          skills, experience, and goals, not just your job title.
        </motion.p>

        {/* Email Signup Form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto liquid-glass p-2 rounded-2xl px-4"
          style={{ borderRadius: '12px' }}
        >
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="flex-1 bg-[var(--color-surface)] border-[var(--color-border)] focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[rgba(60,145,230,0.35)] rounded-xl min-h-[44px] transition-all duration-180"
            style={{ borderRadius: '12px', fontSize: '16px', padding: '12px 16px' }}
          />

          <Button
            type="submit"
            variant="gradient"
            className="group focus-visible:ring-2 focus-visible:ring-[rgba(60,145,230,0.4)] rounded-full min-h-[44px] px-6 py-3"
          >
            Get Early Access
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-200" />
          </Button>
        </motion.form>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-16 sm:mt-20"
        >
          <div className="w-6 h-10 border-2 border-[var(--color-border)] rounded-full mx-auto flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-1.5 h-1.5 bg-[var(--color-muted)] rounded-full"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
