"use client";
import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import {
  XCircle,
  Search,
  FileX,
  FileEdit,
  RotateCcw,
  Users,
} from "lucide-react";

const problems = [
  {
    icon: Search,
    title: "No Personalisation",
    description:
      "Everyone sees the same feed; no AI that understands individual skills.",
    color: "from-blue-500 to-indigo-500",
  },
  {
    icon: XCircle,
    title: '"Am I a Fit?" Confusion',
    description: "Portals list jobs but never explain why or how you fit.",
    color: "from-red-500 to-rose-500",
  },
  {
    icon: FileX,
    title: "Fake or Outdated Jobs",
    description: "Too many listings lead to dead ends or fraudulent openings.",
    color: "from-orange-500 to-amber-500",
  },
  {
    icon: FileEdit,
    title: "Resume Tailoring Struggles",
    description:
      "Unsure how to adapt your resume for each role while keeping ATS friendly.",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: RotateCcw,
    title: "Repetitive Applications",
    description: "Re-upload, re-type, re-fill, every single time.",
    color: "from-purple-500 to-fuchsia-500",
  },
  {
    icon: Users,
    title: "No Referral Access",
    description: "Only a few get insider recommendations.",
    color: "from-pink-500 to-rose-500",
  },
];

interface TypewriterProps {
  text: string;
  letterDelay?: number; // time between each letter revealing
  eraseDelay?: number; // time after full text before erasing
  fadeOutDuration?: number; // time to fade out before restart
  loop?: boolean;
  className?: string;
}

export function Typewriter({
  text,
  letterDelay = 0.1, // seconds
  eraseDelay = 2.0, // seconds
  fadeOutDuration = 0.5, // seconds
  loop = true,
  className = "",
}: TypewriterProps) {
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (!loop) return;

    const totalTime = text.length * letterDelay * 1000 + eraseDelay * 1000;
    const timer = setTimeout(
      () => {
        setCycle((c) => c + 1);
      },
      totalTime + fadeOutDuration * 1000
    );

    return () => clearTimeout(timer);
  }, [cycle, text, letterDelay, eraseDelay, fadeOutDuration, loop]);

      return (
        <motion.span
          key={cycle}
          className={`inline-block text-[var(--color-text)] ${className}`}
          initial="initial"
          animate="animate"
          exit="exit"
        >
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: i * letterDelay, duration: 0 }}
          className="relative"
        >
          {char}
          {/* Cursor block */}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{
              delay: i * letterDelay,
              times: [0, 0.1, 1],
              duration: letterDelay,
            }}
            className="absolute right-0 top-0 bottom-0 w-0.5 bg-[var(--color-primary)]"
          />
        </motion.span>
      ))}
      {/* Fade out before restart */}
      <motion.span
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{
          delay: text.length * letterDelay + eraseDelay,
          duration: fadeOutDuration,
        }}
      />
    </motion.span>
  );
}

export default function Problem() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="problem"
      ref={ref}
      className="py-20 sm:py-24 md:py-28 relative overflow-hidden"
      style={{
        transform: 'scale(0.85)',
        transformOrigin: 'top center',
        background: 'rgba(60, 145, 230, 0.035)',
      }}
    >
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[rgba(60,145,230,0.04)] rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[rgba(76,183,165,0.04)] rounded-full blur-3xl" />

      <div className="max-w-[1200px] mx-auto px-6 sm:px-10 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-10 md:mb-12 px-2"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 text-[var(--color-text)]">
            Job search is broken.
          </h2>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-[var(--color-muted)] max-w-3xl mx-auto px-4" style={{ lineHeight: '1.65' }}>
            Endless scrolling. Irrelevant results. Fake openings. Frustration
            should not be part of finding a job.
          </p>
        </motion.div>

        {/* Problem Grid - Liquid Design Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {problems.map((problem, index) => (
            <motion.div
              key={problem.title}
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ 
                y: -8,
                scale: 1.02,
                transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
              }}
              className="relative group text-center h-full flex flex-col"
            >
              {/* Glassmorphic Card - Matching Site Style */}
              <div
                className="relative p-6 rounded-2xl overflow-hidden liquid-glass h-full flex flex-col card-hover"
                style={{
                  borderRadius: '16px',
                  boxShadow: 'var(--shadow-soft)',
                  border: '1px solid var(--color-border)',
                }}
              >
                {/* Content */}
                <div className="relative z-10 flex flex-col flex-grow">
                  {/* Icon */}
                  <div
                    className="mx-auto mb-4 sm:mb-6 w-12 h-12 rounded-full flex items-center justify-center transition-transform duration-180 relative"
                    style={{ 
                      background: 'rgba(60, 145, 230, 0.12)',
                      width: '48px',
                      height: '48px',
                    }}
                  >
                    <problem.icon className="h-6 w-6 text-[var(--color-primary)] relative z-10" />
                  </div>

                  {/* Text */}
                  <h3 className="text-xl sm:text-2xl font-semibold mb-2 sm:mb-3 text-[var(--color-text)] relative z-10 px-2">
                    {problem.title}
                  </h3>
                  <p className="text-[var(--color-muted)] text-base sm:text-lg relative z-10 px-2 flex-grow" style={{ lineHeight: '1.65' }}>
                    {problem.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Closing Line with Typing Animation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 2, delay: 1 }}
          className="text-center text-lg sm:text-xl md:text-2xl font-semibold mt-8 sm:mt-10 md:mt-12 text-[var(--color-text)] px-4"
        >
          <Typewriter
            text="It's not you. It's the system. Tailorec is here to fix it."
            letterDelay={0.06}
            eraseDelay={1.0}
            fadeOutDuration={0.25}
            className=""
          />
        </motion.div>
      </div>
    </section>
  );
}
