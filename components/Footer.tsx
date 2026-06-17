export default function Footer() {
  return (
    <footer className="bg-[#1F2937] dark:bg-[#111827] text-[#9CA3AF] py-12 px-4 transition-colors">
      {/* Gold accent line */}
      <div className="w-full h-px bg-[#D4AF37] mb-8" />

      <div className="flex flex-col items-center gap-4 text-center">
        {/* Cross symbol */}
        <span className="text-[#D4AF37] text-2xl leading-none select-none">
          ✝
        </span>

        {/* Primary title */}
        <p
          className="text-sm text-[#9CA3AF] tracking-wide"
          style={{ fontFamily: "var(--font-cinzel)" }}
        >
          Phân Tích Thần Học Và Luân Lý Xã Hội
        </p>

        {/* Subtitle */}
        <p
          className="text-xs text-[#9CA3AF] italic max-w-md"
          style={{ fontFamily: "var(--font-lora)" }}
        >
          Nghiên cứu dựa trên các văn kiện Huấn quyền của Giáo hội Công giáo
        </p>

        {/* Year */}
        <p className="text-xs text-[#9CA3AF] mt-2">© 2025</p>
      </div>
    </footer>
  );
}
