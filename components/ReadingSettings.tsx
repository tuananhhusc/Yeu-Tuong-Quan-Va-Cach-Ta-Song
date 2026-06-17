"use client";

import { useTheme } from "next-themes";
import { useReading } from "./ReadingProvider";
import { Moon, Sun, Type, Minus, Plus, Maximize2, Minimize2, Printer, Settings2, X } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ReadingSettings() {
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { theme, setTheme } = useTheme();
  const { fontSize, setFontSize, focusMode, setFocusMode } = useReading();

  useEffect(() => {
    setMounted(true);
    
    // Close dropdown when clicking outside
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!mounted) {
    return <div className="fixed top-4 right-4 z-50 h-10 w-10"></div>;
  }

  const handlePrint = () => {
    window.print();
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className="fixed top-4 right-4 z-50 flex flex-col items-end gap-2 print:hidden">
      
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2.5 rounded-full bg-[#1F2937] dark:bg-[#374151] text-[#D4AF37] shadow-lg hover:bg-[#374151] dark:hover:bg-[#4B5563] transition-colors cursor-pointer border border-transparent dark:border-[#4B5563]"
        title="Công cụ học thuật"
        aria-label="Mở công cụ học thuật"
      >
        <motion.div
          initial={false}
          animate={{ rotate: isOpen ? 90 : 0 }}
          transition={{ duration: 0.2 }}
        >
          {isOpen ? <X size={20} /> : <Settings2 size={20} />}
        </motion.div>
      </button>

      {/* Expanded Tools Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="flex flex-col gap-1.5 bg-[#F9F8F6] dark:bg-[#1F2937] border border-[#E5E7EB] dark:border-[#374151] rounded-2xl p-2 shadow-2xl min-w-[200px]"
          >
            {/* Theme Toggle */}
            <div className="flex items-center justify-between gap-4 px-3 py-1.5">
              <span className="text-[11px] font-bold text-[#6B7280] dark:text-[#9CA3AF] uppercase tracking-wider" style={{ fontFamily: "var(--font-cinzel)" }}>Giao diện</span>
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="p-1.5 rounded-full hover:bg-[#E5E7EB] dark:hover:bg-[#374151] text-[#1F2937] dark:text-[#E5E7EB] transition-colors cursor-pointer"
                title="Chuyển chế độ Sáng/Tối"
              >
                {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              </button>
            </div>

            <div className="h-px w-full bg-[#E5E7EB] dark:bg-[#374151]" />

            {/* Font Size Toggle */}
            <div className="flex items-center justify-between gap-4 px-3 py-1.5">
              <span className="text-[11px] font-bold text-[#6B7280] dark:text-[#9CA3AF] uppercase tracking-wider" style={{ fontFamily: "var(--font-cinzel)" }}>Cỡ chữ</span>
              <div className="flex items-center gap-1 text-[#1F2937] dark:text-[#E5E7EB]">
                <button
                  onClick={() => setFontSize(fontSize === "lg" ? "md" : "sm")}
                  disabled={fontSize === "sm"}
                  className="p-1.5 rounded-full hover:bg-[#E5E7EB] dark:hover:bg-[#374151] disabled:opacity-30 transition-colors cursor-pointer"
                  title="Thu nhỏ chữ"
                >
                  <Minus size={14} />
                </button>
                <span className="mx-0.5"><Type size={14} /></span>
                <button
                  onClick={() => setFontSize(fontSize === "sm" ? "md" : "lg")}
                  disabled={fontSize === "lg"}
                  className="p-1.5 rounded-full hover:bg-[#E5E7EB] dark:hover:bg-[#374151] disabled:opacity-30 transition-colors cursor-pointer"
                  title="Phóng to chữ"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            <div className="h-px w-full bg-[#E5E7EB] dark:bg-[#374151]" />

            {/* Focus Mode Toggle */}
            <div className="flex items-center justify-between gap-4 px-3 py-1.5">
              <span className="text-[11px] font-bold text-[#6B7280] dark:text-[#9CA3AF] uppercase tracking-wider" style={{ fontFamily: "var(--font-cinzel)" }}>Tập trung</span>
              <button
                onClick={() => setFocusMode(!focusMode)}
                className={`p-1.5 rounded-full hover:bg-[#E5E7EB] dark:hover:bg-[#374151] transition-colors cursor-pointer ${focusMode ? 'text-[#D4AF37]' : 'text-[#1F2937] dark:text-[#E5E7EB]'}`}
                title={focusMode ? "Tắt chế độ tập trung" : "Bật chế độ tập trung"}
              >
                {focusMode ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
              </button>
            </div>
            
            <div className="h-px w-full bg-[#E5E7EB] dark:bg-[#374151]" />

            {/* Print */}
            <div className="flex items-center justify-between gap-4 px-3 py-1.5">
              <span className="text-[11px] font-bold text-[#6B7280] dark:text-[#9CA3AF] uppercase tracking-wider" style={{ fontFamily: "var(--font-cinzel)" }}>Xuất bản</span>
              <button
                onClick={handlePrint}
                className="p-1.5 rounded-full hover:bg-[#E5E7EB] dark:hover:bg-[#374151] text-[#1F2937] dark:text-[#E5E7EB] transition-colors cursor-pointer"
                title="Tải PDF / In bài viết"
              >
                <Printer size={16} />
              </button>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
