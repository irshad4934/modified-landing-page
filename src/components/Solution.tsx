"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Sparkles,
  Target,
  CheckCircle,
  Wand2,
  Zap,
  Network,
} from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Personalised Feed",
    description: "Every user gets a job feed curated uniquely for them.",
    color: "from-blue-500 to-indigo-500",
  },
  {
    icon: Target,
    title: "Transparent Fit Score",
    description: "See exactly why each role matches your skills.",
    color: "from-rose-500 to-red-500",
  },
  {
    icon: CheckCircle,
    title: "Verified Listings",
    description: "Only from trusted company sources. No fake or expired jobs.",
    color: "from-emerald-500 to-green-600",
  },
  {
    icon: Wand2,
    title: "AI Resume Tailor",
    description: "Instantly rewrite your resume for every role.",
    color: "from-purple-500 to-fuchsia-500",
  },
  {
    icon: Zap,
    title: "One-Click Apply",
    description:
      "Apply fast and track your application progress without re-entering details.",
    color: "from-amber-500 to-orange-500",
  },
  {
    icon: Network,
    title: "Smart Referral Access",
    description:
      "Discover employees in your network who can refer you for the role.",
    color: "from-pink-500 to-rose-500",
  },
];

export default function Solution() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="solution"
      ref={ref}
      className="py-20 sm:py-24 md:py-28 relative overflow-hidden border-t border-[var(--color-border)] section-glass-bg"
      style={{
        transform: 'scale(0.85)',
        transformOrigin: 'top center',
        borderTopColor: 'var(--color-border)',
        borderTopOpacity: 0.5,
      }}
    >
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[rgba(76,183,165,0.04)] rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[rgba(60,145,230,0.04)] rounded-full blur-3xl" />

      <div className="max-w-[1200px] mx-auto px-6 sm:px-10 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-10 md:mb-12 px-2"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
            We're fixing what job search got wrong.
          </h2>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-[var(--color-muted)] max-w-3xl mx-auto px-4" style={{ lineHeight: '1.65' }}>
            Tailorec reimagines job search with AI that truly understands you.
            No fake listings. No clutter. Just verified and personalised
            opportunities.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, scale: 0.8, y: 40 }}
              animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: "easeOut",
              }}
              className="relative group text-center h-full flex flex-col halo-before"
            >
              {/* Glassmorphic Card - Liquid Glass Style */}
              <div
                className="glass-card p-6 sm:p-7 md:p-8 h-full flex flex-col"
              >
                {/* Icon - Larger size with glass styling */}
                <div
                  className="glass-icon mx-auto mb-4 sm:mb-6 flex items-center justify-center transition-transform duration-180 relative w-14 h-14 md:w-16 md:h-16 lg:w-[72px] lg:h-[72px]"
                >
                  <feature.icon 
                    className="relative z-10 w-8 h-8 md:w-9 md:h-9 lg:w-10 lg:h-10" 
                    style={{
                      strokeWidth: '2.5',
                    }}
                  />
                </div>

                {/* Text */}
                <h3 className="text-xl sm:text-2xl font-semibold mb-2 sm:mb-3 text-[var(--color-text)] relative z-10 px-2">{feature.title}</h3>
                <p className="text-[var(--color-muted)] text-base sm:text-lg relative z-10 px-2 flex-grow" style={{ lineHeight: '1.65' }}>
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Closing Line */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center text-lg sm:text-xl md:text-2xl font-semibold mt-8 sm:mt-10 md:mt-12 text-[var(--color-text)] px-4"
        >
          Tailorec is not just another job portal.{" "}
          <span className="text-gradient">It's your AI career companion.</span>
        </motion.p>
      </div>
    </section>
  );
}
