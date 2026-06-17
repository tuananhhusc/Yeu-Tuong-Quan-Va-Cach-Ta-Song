"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { List, X } from "lucide-react";

interface TocItem {
  id: string;
  heading: string;
  level: 2 | 3;
}

interface TableOfContentsProps {
  items: TocItem[];
  mode: "desktop" | "mobile";
}

export default function TableOfContents({ items, mode }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  // IntersectionObserver to track visible sections
  useEffect(() => {
    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter(Boolean) as HTMLElement[];

    if (elements.length === 0) return;

    observerRef.current = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries.find((entry) => entry.isIntersecting);
        if (visibleEntry) {
          setActiveId(visibleEntry.target.id);
        }
      },
      {
        rootMargin: "-20% 0px -70% 0px",
      }
    );

    elements.forEach((el) => observerRef.current?.observe(el));

    return () => {
      observerRef.current?.disconnect();
    };
  }, [items]);

  const handleClick = useCallback((id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setMobileOpen(false);
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const tocListContent = (
    <nav aria-label="Mục lục">
      <ul className="space-y-1">
        {items.map((item, index) => {
          const isActive = activeId === item.id;
          return (
            <motion.li
              key={item.id}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.04 }}
            >
              <button
                onClick={() => handleClick(item.id)}
                className={`
                  block w-full text-left transition-colors duration-200 cursor-pointer
                  truncate py-1.5 rounded-r-sm
                  ${item.level === 2 ? "text-sm font-semibold" : "pl-4 text-xs"}
                  ${
                    isActive
                      ? "text-[#D4AF37] border-l-2 border-[#D4AF37] pl-3 font-semibold"
                      : "text-[#6B7280] dark:text-[#9CA3AF] border-l-2 border-transparent pl-3 hover:text-[#1F2937] dark:hover:text-[#E5E7EB]"
                  }
                `}
                title={item.heading}
              >
                {item.heading}
              </button>
            </motion.li>
          );
        })}
      </ul>
    </nav>
  );

  /* ── Desktop: Sidebar content ── */
  if (mode === "desktop") {
    return (
      <div className="pr-4">
        <p
          className="text-sm uppercase tracking-widest text-[#D4AF37] mb-4"
          style={{ fontFamily: "var(--font-cinzel)" }}
        >
          Mục Lục
        </p>
        {tocListContent}
      </div>
    );
  }

  /* ── Mobile: Floating Button + Drawer ── */
  return (
    <div className="lg:hidden">
      {/* Trigger Button */}
      <button
        onClick={() => setMobileOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex items-center justify-center w-12 h-12
                   rounded-full bg-[#1F2937] dark:bg-[#374151] text-[#D4AF37] shadow-lg
                   hover:bg-[#374151] dark:hover:bg-[#4B5563] transition-colors duration-200 cursor-pointer"
        aria-label="Mở mục lục"
      >
        <List size={22} />
      </button>

      {/* Drawer Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="toc-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-black/50"
            />

            {/* Drawer Panel */}
            <motion.div
              key="toc-drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              className="fixed top-0 right-0 z-50 h-full w-72 max-w-[85vw]
                         bg-[#F9F8F6] dark:bg-[#1F2937] shadow-2xl flex flex-col"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between px-5 pt-5 pb-3 border-b border-[#D4AF37]/30">
                <p
                  className="text-sm uppercase tracking-widest text-[#D4AF37]"
                  style={{ fontFamily: "var(--font-cinzel)" }}
                >
                  Mục Lục
                </p>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-1.5 rounded-md text-[#6B7280] dark:text-[#9CA3AF] hover:text-[#1F2937] dark:hover:text-[#E5E7EB]
                             hover:bg-[#E5E7EB] dark:hover:bg-[#374151] transition-colors duration-200 cursor-pointer"
                  aria-label="Đóng mục lục"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Drawer Body */}
              <div className="flex-1 overflow-y-auto px-5 py-4 toc-scroll">
                {tocListContent}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
