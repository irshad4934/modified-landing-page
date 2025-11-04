"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Cpu, Lightbulb } from "lucide-react";

const roles = [
  {
    icon: Cpu,
    title: "Machine Learning Engineer",
    subtitle: "(Co-founder & Head of AI)",
    description: "Architect the intelligence behind Tailorec. Design models, deploy pipelines, and lead all things ML from beta to scale.",
    cta: "View Role",
    gradient: "gradient-primary",
  },
  {
    icon: Lightbulb,
    title: "Create Your Own Role",
    subtitle: "",
    description: "Don't see a role that fits? Tell us how you can contribute. We're always open to passionate builders, whether in AI, frontend, design, or growth.",
    cta: "Pitch Yourself",
    gradient: "gradient-accent",
  },
];

export default function Careers() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="careers" ref={ref} className="py-20 sm:py-24 md:py-28 relative overflow-hidden border-t border-[var(--color-border)]" style={{ borderTopColor: 'var(--color-border)', borderTopOpacity: 0.5 }}>
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[rgba(60,145,230,0.04)] rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[rgba(76,183,165,0.04)] rounded-full blur-3xl" />

      <div className="max-w-[1100px] mx-auto px-6 sm:px-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-10 md:mb-12 px-2"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
            Join us in reimagining how the world finds work.
          </h2>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-[var(--color-muted)] max-w-3xl mx-auto px-4" style={{ lineHeight: '1.65' }}>
            We're a small, ambitious team of engineers, designers, and dreamers working to fix what's broken in hiring. If you're passionate about machine learning, product building, or creating meaningful solutions, we'd love to hear from you.
          </p>
        </motion.div>

        {/* Open Roles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-8 sm:mb-10 md:mb-12">
          {roles.map((role, index) => (
            <motion.div
              key={role.title}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="liquid-glass p-6 sm:p-8 rounded-2xl transition-all duration-180 group relative overflow-hidden card-hover"
              style={{ 
                borderRadius: '20px',
                border: index === 0 ? '1px solid var(--color-secondary)' : '1px solid var(--color-accent)',
                borderOpacity: 0.3,
              }}
            >
              <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-lg sm:rounded-xl flex items-center justify-center mb-4 sm:mb-6 group-hover:scale-110 transition-transform duration-180`}
                style={{ background: role.gradient === 'gradient-primary' ? 'var(--color-primary)' : 'var(--color-accent)' }}
              >
                <role.icon className="h-6 w-6 sm:h-7 sm:w-7 text-white" />
              </div>

              <h3 className="text-xl sm:text-2xl font-bold mb-2 text-[var(--color-text)]">{role.title}</h3>
              {role.subtitle && (
                <p className="text-xs sm:text-sm text-[var(--color-muted)] mb-3 sm:mb-4">{role.subtitle}</p>
              )}
              <p className="text-sm sm:text-base text-[var(--color-muted)] mb-4 sm:mb-6" style={{ lineHeight: '1.65' }}>
                {role.description}
              </p>

              <Button
                className={`${role.gradient === 'gradient-primary' ? 'bg-[var(--color-primary)] hover:bg-[#2E7FCD]' : 'bg-[var(--color-accent)] hover:opacity-90'} text-white transition-colors duration-180 group/btn w-full sm:w-auto min-h-[44px] focus-visible:ring-2 focus-visible:ring-[rgba(60,145,230,0.4)]`}
              >
                {role.cta}
                <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform duration-200" />
              </Button>
            </motion.div>
          ))}
        </div>

        {/* Closing Line */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center"
        >
          <p className="text-lg sm:text-xl md:text-2xl font-semibold text-[var(--color-text)] px-4">
            We're not just hiring. We're inviting collaborators.
          </p>
          <p className="text-base sm:text-lg text-[var(--color-muted)] mt-3 px-4" style={{ lineHeight: '1.65' }}>
            If you want to build something with real impact, <span className="text-gradient font-bold">Tailorec is your place.</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
