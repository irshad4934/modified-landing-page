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
      className="py-20 sm:py-32 relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-green-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            We're fixing what job search got wrong.
          </h2>
          <p className="text-xl sm:text-2xl text-muted-foreground max-w-3xl mx-auto">
            Tailorec reimagines job search with AI that truly understands you.
            No fake listings. No clutter. Just verified and personalised
            opportunities.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
              whileHover={{ scale: 1.05 }}
              className="liquid-glass p-8 rounded-3xl transition-all duration-300 group shadow-md hover:shadow-xl text-center"
            >
              {/* Icon */}
              <div
                className={`mx-auto mb-6 w-20 h-20 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}
              >
                <feature.icon className="h-10 w-10 text-white drop-shadow-md" />
              </div>

              {/* Text */}
              <h3 className="text-2xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Closing Line */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center text-xl sm:text-2xl font-semibold mt-16"
        >
          Tailorec is not just another job portal.{" "}
          <span className="text-gradient">It's your AI career companion.</span>
        </motion.p>
      </div>
    </section>
  );
}
