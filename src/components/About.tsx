"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Brain, Code, Users, Award } from "lucide-react";

const credentials = [
  { icon: Brain, text: "Meta" },
  { icon: Award, text: "Stanford" },
  { icon: Code, text: "Princeton" },
  { icon: Users, text: "Cornell" },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      ref={ref}
      className="py-20 sm:py-24 md:py-28 relative overflow-hidden border-t border-[var(--color-border)]"
      style={{
        borderTopColor: 'var(--color-border)',
        borderTopOpacity: 0.5,
        background: 'linear-gradient(180deg, rgba(60,145,230,0.04) 0%, transparent 100%)',
      }}
    >
      {/* Background Elements */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[rgba(60,145,230,0.04)] rounded-full blur-3xl" />

      <div className="max-w-[1100px] mx-auto px-6 sm:px-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-10 md:mb-12 px-2"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
            Built by people who have lived the problem.
          </h2>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-[var(--color-muted)] px-4" style={{ lineHeight: '1.65' }}>
            Tailorec was born out of frustration: from endless job hunts, fake
            listings, and keyword-driven portals that never really understood
            candidates.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="liquid-glass p-6 sm:p-8 md:p-12 rounded-xl sm:rounded-2xl mb-8 sm:mb-10 md:mb-12"
          style={{ borderRadius: '16px' }}
        >
          <p className="text-base sm:text-lg md:text-xl text-[var(--color-muted)] mb-4 sm:mb-6" style={{ lineHeight: '1.65' }}>
            <span className="font-semibold text-[var(--color-text)]">
              We've lived the problem. Now we're building the solution.
            </span>
          </p>
          <p className="text-sm sm:text-base md:text-lg text-[var(--color-muted)] mb-4 sm:mb-6" style={{ lineHeight: '1.65' }}>
            Tailorec was founded by a team of engineers and builders who have
            experienced the pain of job search first-hand. With experience
            across Meta, Stanford, Princeton, and Cornell, our team combines
            deep machine learning expertise, full-stack engineering, and
            human-centred product design—everything needed to turn this vision
            into reality.
          </p>
          <p className="text-sm sm:text-base md:text-lg text-[var(--color-muted)]" style={{ lineHeight: '1.65' }}>
            We didn't start Tailorec to build another job portal.{" "}
            <span className="font-semibold text-[var(--color-text)]">
              We started it to build the intelligence layer that hiring has
              always needed.
            </span>
          </p>
        </motion.div>

        {/* Credentials */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-4 sm:gap-6"
        >
          {credentials.map((cred, index) => (
            <motion.div
              key={cred.text}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
              className="flex items-center gap-2 sm:gap-3 glass-effect px-4 sm:px-6 py-2 sm:py-3 rounded-full hover:scale-105 transition-transform duration-180 min-h-[44px] border border-[var(--color-border)] hover:bg-[rgba(60,145,230,0.03)]"
              style={{ borderRadius: '9999px' }}
            >
              <cred.icon className="h-4 w-4 sm:h-5 sm:w-5 text-[var(--color-primary)]" />
              <span className="font-semibold text-sm sm:text-base text-[var(--color-text)]">{cred.text}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
