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
      className={`inline-block text-black ${className}`}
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
            className="absolute right-0 top-0 bottom-0 w-0.5 bg-black"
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
      className="py-20 sm:py-32 relative overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            Job search is broken.
          </h2>
          <p className="text-xl sm:text-2xl text-muted-foreground max-w-3xl mx-auto">
            Endless scrolling. Irrelevant results. Fake openings. Frustration
            should not be part of finding a job.
          </p>
        </motion.div>

        {/* Problem Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {problems.map((problem, index) => (
            <motion.div
              key={problem.title}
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
                className={`mx-auto mb-6 w-20 h-20 rounded-2xl bg-gradient-to-br ${problem.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}
              >
                <problem.icon className="h-10 w-10 text-white drop-shadow-md" />
              </div>

              {/* Text */}
              <h3 className="text-2xl font-semibold mb-3">{problem.title}</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                {problem.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Closing Line with Typing Animation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 2, delay: 1 }}
          className="text-center text-xl sm:text-2xl font-semibold mt-20"
        >
          <Typewriter
            text="It's not you. It's the system. Tailorec is here to fix it."
            letterDelay={0.06}
            eraseDelay={1.0}
            fadeOutDuration={0.25}
            className="" // you can add additional styling
          />
        </motion.div>
      </div>
    </section>
  );
}
