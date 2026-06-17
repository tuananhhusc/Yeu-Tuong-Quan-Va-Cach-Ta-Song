"use client";

import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export interface Reference {
  id: number;
  title: string;
  url: string;
}

export interface ReferencesSectionProps {
  references: Reference[];
}

/* ------------------------------------------------------------------ */
/*  Animation variants                                                 */
/* ------------------------------------------------------------------ */

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

/* ------------------------------------------------------------------ */
/*  Decorative Divider                                                 */
/* ------------------------------------------------------------------ */

function GoldCrossDivider() {
  return (
    <div className="relative flex items-center justify-center my-16">
      {/* Left rule */}
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-[#D4AF37]/40" />

      {/* Center cross */}
      <span
        className="mx-4 text-[#D4AF37]/60 text-lg select-none"
        aria-hidden="true"
      >
        ✝
      </span>

      {/* Right rule */}
      <div className="flex-1 h-px bg-gradient-to-l from-transparent via-[#D4AF37]/40 to-[#D4AF37]/40" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Single Reference Item                                              */
/* ------------------------------------------------------------------ */

function ReferenceItem({ reference }: { reference: Reference }) {
  const handleBackToText = () => {
    /* Try to find the citation superscript that links to this ref */
    const citation = document.querySelector(
      `sup.citation[data-ref="${reference.id}"]`
    ) as HTMLElement | null;

    if (citation) {
      citation.scrollIntoView({ behavior: "smooth", block: "center" });

      /* Brief highlight flash */
      citation.classList.add("citation-highlight");
      setTimeout(() => citation.classList.remove("citation-highlight"), 2000);
    } else {
      /* Fallback: scroll to top of content */
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <motion.div
      id={`ref-${reference.id}`}
      className="flex items-start gap-4 py-4 border-b border-dashed border-[#E5E7EB] dark:border-[#374151] last:border-b-0 transition-colors duration-500"
      variants={itemVariants}
    >
      {/* Number badge */}
      <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] text-sm font-bold">
        {reference.id}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p
          className="text-base text-[#1F2937] dark:text-[#E5E7EB] leading-relaxed"
          style={{ fontFamily: "var(--font-lora)" }}
        >
          {reference.title}
        </p>

        {reference.url && (
          <a
            href={reference.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-block text-sm text-[#D4AF37] underline decoration-dotted underline-offset-4 break-all transition-colors hover:text-[#7C2D2D] dark:hover:text-[#F9F8F6]"
            style={{ fontFamily: "var(--font-lora)" }}
          >
            {reference.url}
          </a>
        )}
      </div>

      {/* Back-to-text button */}
      <button
        onClick={handleBackToText}
        className="flex-shrink-0 mt-1 flex items-center gap-1 text-xs text-[#9CA3AF] transition-colors hover:text-[#D4AF37] cursor-pointer"
        title="Quay lại trích dẫn"
        aria-label={`Quay lại trích dẫn ${reference.id}`}
      >
        <ArrowUp className="w-3.5 h-3.5" />
      </button>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main Component                                                     */
/* ------------------------------------------------------------------ */

export default function ReferencesSection({
  references,
}: ReferencesSectionProps) {
  if (!references || references.length === 0) return null;

  return (
    <>
      <GoldCrossDivider />

      <motion.section
        id="references"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        variants={containerVariants}
      >
        {/* Section title */}
        <h2
          className="mt-0 mb-8 text-2xl font-bold text-[#1F2937] dark:text-[#F9F8F6] md:text-3xl"
          style={{
            fontFamily: "var(--font-cinzel)",
            borderBottom: "1px solid rgba(212, 175, 55, 0.3)",
            paddingBottom: "0.75rem",
          }}
        >
          Nguồn Trích Dẫn
        </h2>

        {/* Reference list */}
        <div className="space-y-0">
          {references.map((ref) => (
            <ReferenceItem key={ref.id} reference={ref} />
          ))}
        </div>
      </motion.section>
    </>
  );
}
