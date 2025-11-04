"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Send, Linkedin, Heart } from "lucide-react";

export default function Footer() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Handle form submission
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <footer id="contact" ref={ref} className="py-20 sm:py-24 md:py-28 relative overflow-hidden border-t border-[var(--color-border)]">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[rgba(60,145,230,0.04)] rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[rgba(76,183,165,0.04)] rounded-full blur-3xl" />

      <div className="max-w-[1100px] mx-auto px-6 sm:px-10 relative">
        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-8 sm:mb-10 md:mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-center text-[var(--color-text)] px-2">Get in Touch</h2>
          <p className="text-base sm:text-lg text-[var(--color-muted)] text-center mb-8 sm:mb-10 px-4" style={{ lineHeight: '1.65' }}>
            Have a question, partnership idea, or just want to say hello? We'd love to hear from you.
          </p>

          <form onSubmit={handleSubmit} className="liquid-glass p-6 sm:p-8 rounded-xl sm:rounded-2xl space-y-4 sm:space-y-6" style={{ borderRadius: '16px' }}>
            <div>
              <Label htmlFor="name" className="text-sm font-medium mb-2 block">
                Full Name
              </Label>
              <Input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                required
                className="bg-[var(--color-surface)] border-[var(--color-border)] focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[rgba(60,145,230,0.35)] rounded-xl min-h-[44px]"
                style={{ borderRadius: '12px', fontSize: '16px', padding: '12px 16px' }}
                placeholder="John Doe"
              />
            </div>

            <div>
              <Label htmlFor="email" className="text-sm font-medium mb-2 block">
                Email Address
              </Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="bg-[var(--color-surface)] border-[var(--color-border)] focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[rgba(60,145,230,0.35)] rounded-xl min-h-[44px]"
                style={{ borderRadius: '12px', fontSize: '16px', padding: '12px 16px' }}
                placeholder="john@example.com"
              />
            </div>

            <div>
              <Label htmlFor="message" className="text-sm font-medium mb-2 block">
                Message
              </Label>
              <Textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                className="bg-[var(--color-surface)] border-[var(--color-border)] focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[rgba(60,145,230,0.35)] rounded-xl min-h-[120px]"
                style={{ borderRadius: '12px', fontSize: '16px', padding: '12px 16px' }}
                placeholder="Tell us what's on your mind..."
              />
            </div>

            <Button
              type="submit"
              className="bg-[var(--color-primary)] text-white hover:bg-[#2E7FCD] transition-colors duration-200 group w-full min-h-[44px] focus-visible:ring-2 focus-visible:ring-[rgba(60,145,230,0.4)] rounded-xl"
              style={{ borderRadius: '12px' }}
            >
              Send Message
              <Send className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-200" />
            </Button>
          </form>
        </motion.div>

        {/* Footer Information */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="border-t border-[var(--color-border)] pt-12"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            {/* Logo & Tagline */}
            <div className="text-center md:text-left">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/1b-Picsart-AiImageEnhancer-1761549901796.png"
                alt="Tailorec"
                width={150}
                height={40}
                className="h-8 w-auto mb-3 mx-auto md:mx-0"
              />
              <p className="text-sm text-[var(--color-muted)]">
                Find Jobs That Fit. Not Just Jobs That Exist.
              </p>
            </div>

            {/* Contact & Socials */}
            <div className="text-center md:text-right">
              <a
                href="mailto:tailorecai@gmail.com"
                className="text-sm text-[var(--color-muted)] hover:text-[var(--color-primary)] transition-colors duration-200 mb-3 block"
              >
                tailorecai@gmail.com
              </a>
              <div className="flex items-center justify-center md:justify-end gap-4">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 sm:w-10 sm:h-10 rounded-full glass-effect flex items-center justify-center hover:scale-110 transition-transform duration-200 min-h-[44px] min-w-[44px]"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-5 w-5 sm:h-5 sm:w-5 text-[var(--color-text)]" />
                </a>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 sm:w-10 sm:h-10 rounded-full glass-effect flex items-center justify-center hover:scale-110 transition-transform duration-200 min-h-[44px] min-w-[44px]"
                  aria-label="X (formerly Twitter)"
                >
                  <svg className="h-5 w-5 sm:h-5 sm:w-5 text-[var(--color-text)]" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-8 sm:mt-10 md:mt-12 pb-20 sm:pb-24 md:pb-0 text-center text-sm text-[var(--color-muted)]">
            <p>
              © 2025 Tailorec. All Rights Reserved.
            </p>
            <p className="flex items-center justify-center gap-2 mt-1">
              Made with <Heart className="h-4 w-4 text-[var(--color-error)] fill-current" /> in India.
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
