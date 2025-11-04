"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Sparkles } from "lucide-react";

export default function EarlyAccess() {
  const [email, setEmail] = useState("");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Email submitted:", email);
    // Handle email submission
  };

  return (
    <section
      id="early-access"
      ref={ref}
      className="py-20 sm:py-24 md:py-28 relative overflow-hidden border-t border-[var(--color-border)]"
      style={{ borderTopColor: 'var(--color-border)', borderTopOpacity: 0.5 }}
    >
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-10 left-10 w-72 h-72 bg-[rgba(60,145,230,0.04)] rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-[rgba(76,183,165,0.04)] rounded-full blur-3xl" />
      </div>

      <div className="max-w-[1100px] mx-auto px-6 sm:px-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="liquid-glass p-8 sm:p-10 md:p-16 rounded-2xl text-center"
          style={{ borderRadius: '20px', border: '1px solid var(--color-border)' }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 sm:mb-6 rounded-xl sm:rounded-2xl relative flex items-center justify-center"
            style={{ background: 'rgba(60, 145, 230, 0.12)' }}
          >
            <Sparkles className="relative h-6 w-6 sm:h-8 sm:w-8 text-[var(--color-primary)]" />
          </motion.div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 text-[var(--color-text)] px-2">
            Be the first to experience a smarter job search.
          </h2>

          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-[var(--color-muted)] mb-6 sm:mb-8 px-4" style={{ lineHeight: '1.65' }}>
            We're launching soon. Get exclusive early access to Tailorec.
          </p>

          <form onSubmit={handleSubmit} className="max-w-md mx-auto mb-6 sm:mb-8 px-4">
            <div className="flex flex-col sm:flex-row gap-3 liquid-glass p-2 rounded-xl" style={{ borderRadius: '12px' }}>
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 bg-[var(--color-surface)] border-[var(--color-border)] focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[rgba(60,145,230,0.35)] rounded-xl min-h-[44px]"
                style={{ borderRadius: '12px', fontSize: '16px', padding: '12px 16px' }}
              />
              <Button
                type="submit"
                variant="gradient"
                className="group focus-visible:ring-2 focus-visible:ring-[rgba(60,145,230,0.4)] rounded-xl min-h-[44px] px-6"
                style={{ borderRadius: '12px' }}
              >
                Get Early Access
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-200" />
              </Button>
            </div>
          </form>

          <p className="text-xs sm:text-sm text-[var(--color-muted)] mb-6 sm:mb-8 px-4">
            No spam. No empty promises. Just early access to something real.
          </p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="glass-effect px-4 sm:px-6 py-2 sm:py-3 rounded-full inline-block mx-4"
            style={{ borderRadius: '9999px' }}
          >
            <p className="text-xs sm:text-sm font-medium text-[var(--color-text)]">
              Backed by engineers and researchers from{" "}
              <span className="text-gradient font-bold">
                Meta · Stanford · Princeton · Cornell
              </span>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
