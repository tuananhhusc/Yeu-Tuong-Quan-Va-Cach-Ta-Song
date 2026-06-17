"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface HeroSectionProps {
  title: string;
  subtitle: string;
  abstract: string;
}

export default function HeroSection({ title, subtitle, abstract }: HeroSectionProps) {
  const handleScrollDown = () => {
    const firstSection = document.getElementById("content");
    if (firstSection) {
      firstSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#F9F8F6] dark:bg-[#111827] px-6 py-20 transition-colors">
      {/* ── Decorative cross motif ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        {/* Vertical bar */}
        <div className="absolute h-[60%] w-[2px] bg-[#1F2937] dark:bg-[#E5E7EB] opacity-[0.035] dark:opacity-10" />
        {/* Horizontal bar */}
        <div className="absolute h-[2px] w-[30%] -translate-y-[8vh] bg-[#1F2937] dark:bg-[#E5E7EB] opacity-[0.035] dark:opacity-10" />
      </div>

      {/* ── Radial gradient overlay for depth ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-100 dark:opacity-20"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 0%, rgba(31,41,55,0.03) 70%, rgba(31,41,55,0.06) 100%)",
        }}
      />

      {/* ── Content container ── */}
      <div className="relative z-10 flex max-w-4xl flex-col items-center text-center">
        {/* Top gold rule */}
        <motion.div
          className="mb-10 h-[1px] bg-[#D4AF37]"
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 1, ease: "easeOut" }}
          style={{ maxWidth: "16rem" }}
        />

        {/* Title */}
        <motion.h1
          className="max-w-4xl text-3xl leading-tight tracking-wide text-[#1F2937] dark:text-[#F9F8F6] md:text-4xl lg:text-5xl"
          style={{ fontFamily: "var(--font-cinzel)" }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {title}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="mt-4 text-xl italic text-[#D4AF37] md:text-2xl"
          style={{ fontFamily: "var(--font-cinzel)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
        >
          {subtitle}
        </motion.p>

        {/* Bottom gold rule */}
        <motion.div
          className="mt-10 h-[1px] bg-[#D4AF37]"
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          style={{ maxWidth: "16rem" }}
        />

        {/* Abstract */}
        <motion.p
          className="mt-8 max-w-2xl text-lg leading-relaxed text-[#4B5563] dark:text-[#D1D5DB]"
          style={{ fontFamily: "var(--font-lora)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
        >
          {abstract}
        </motion.p>
      </div>

      {/* ── Scroll-down indicator ── */}
      <motion.button
        onClick={handleScrollDown}
        className="absolute bottom-10 z-10 flex cursor-pointer flex-col items-center gap-1 border-none bg-transparent text-[#7C2D2D] dark:text-[#D4AF37] opacity-70 transition-opacity hover:opacity-100"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        aria-label="Cuộn xuống để bắt đầu đọc"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <ChevronDown size={28} strokeWidth={1.5} />
        </motion.div>
        <span
          className="text-xs tracking-widest uppercase"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          Bắt đầu đọc
        </span>
      </motion.button>
    </section>
  );
}
