"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Link as LinkIcon } from "lucide-react";
import type { Section, ContentBlock, TableData } from "@/lib/parseContent";

/* ------------------------------------------------------------------ */
/*  Sub-components                                                     */
/* ------------------------------------------------------------------ */

function SectionHeading({ heading, level, id }: { heading: string; level: 2 | 3; id: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.preventDefault();
    const url = `${window.location.origin}${window.location.pathname}#${id}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (level === 2) {
    return (
      <h2 className="group relative section-heading-h2 flex items-center gap-2">
        <span>{heading}</span>
        <button onClick={handleCopy} className="opacity-0 group-hover:opacity-100 transition-opacity text-[#D4AF37] hover:text-[#7C2D2D] cursor-pointer shrink-0" title="Copy link">
          <LinkIcon size={20} />
        </button>
        {copied && <span className="text-xs text-[#D4AF37] font-normal tracking-wide shrink-0">Copied!</span>}
      </h2>
    );
  }

  return (
    <h3 className="group relative section-heading-h3 flex items-center gap-2">
      <span>{heading}</span>
      <button onClick={handleCopy} className="opacity-0 group-hover:opacity-100 transition-opacity text-[#D4AF37] hover:text-[#7C2D2D] cursor-pointer shrink-0" title="Copy link">
        <LinkIcon size={18} />
      </button>
      {copied && <span className="text-xs text-[#D4AF37] font-normal tracking-wide shrink-0">Copied!</span>}
    </h3>
  );
}

/* ---- Pull Quote -------------------------------------------------- */

function PullQuote({ text }: { text: string }) {
  return (
    <blockquote
      className="pull-quote"
      dangerouslySetInnerHTML={{ __html: text }}
    />
  );
}

/* ---- Paragraph --------------------------------------------------- */

function Paragraph({ text, dropCap }: { text: string; dropCap?: boolean }) {
  return (
    <p
      className={`content-paragraph${dropCap ? " drop-cap" : ""}`}
      dangerouslySetInnerHTML={{ __html: text }}
    />
  );
}

/* ---- Table ------------------------------------------------------- */

function ContentTable({ data }: { data: TableData }) {
  return (
    <div className="mb-8 overflow-x-auto rounded-lg">
      <table className="academic-table">
        <thead>
          <tr>
            {data.headers.map((header, i) => (
              <th key={i} dangerouslySetInnerHTML={{ __html: header }} />
            ))}
          </tr>
        </thead>
        <tbody>
          {data.rows.map((row, rowIdx) => (
            <tr key={rowIdx}>
              {row.map((cell, cellIdx) => (
                <td key={cellIdx} dangerouslySetInnerHTML={{ __html: cell }} />
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---- Block Router ------------------------------------------------ */

function BlockRenderer({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case "paragraph":
      return <Paragraph text={block.text} dropCap={block.dropCap} />;
    case "table":
      return <ContentTable data={block.data} />;
    case "pull-quote":
      return <PullQuote text={block.text} />;
    default:
      return null;
  }
}

/* ------------------------------------------------------------------ */
/*  Main Component                                                     */
/* ------------------------------------------------------------------ */

export interface MarkdownRendererProps {
  sections: Section[];
}

export default function MarkdownRenderer({ sections }: MarkdownRendererProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  /* Citation click handler — event delegation */
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    function handleClick(e: MouseEvent) {
      const target = e.target as HTMLElement;

      /* Walk up from the click target to find a sup.citation */
      const citation = target.closest("sup.citation") as HTMLElement | null;
      if (!citation) return;

      e.preventDefault();

      const refId = citation.getAttribute("data-ref");
      if (!refId) return;

      const refEl = document.getElementById(`ref-${refId}`);
      if (refEl) {
        refEl.scrollIntoView({ behavior: "smooth", block: "center" });

        /* Brief highlight flash */
        refEl.classList.add("ref-highlight");
        setTimeout(() => refEl.classList.remove("ref-highlight"), 2000);
      }
    }

    container.addEventListener("click", handleClick);
    return () => container.removeEventListener("click", handleClick);
  }, []);

  return (
    <div ref={containerRef} className="mx-auto max-w-none">
      {sections.map((section) => (
        <motion.section
          key={section.id}
          id={section.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <SectionHeading heading={section.heading} level={section.level} id={section.id} />

          {section.blocks.map((block, idx) => (
            <BlockRenderer key={idx} block={block} />
          ))}
        </motion.section>
      ))}
    </div>
  );
}
