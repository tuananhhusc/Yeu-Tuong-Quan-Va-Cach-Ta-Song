import fs from "fs";
import path from "path";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export interface Reference {
  id: number;
  title: string;
  url: string;
}

export interface TableData {
  headers: string[];
  rows: string[][];
}

export type ContentBlock =
  | { type: "paragraph"; text: string; dropCap?: boolean }
  | { type: "table"; data: TableData }
  | { type: "pull-quote"; text: string };

export interface Section {
  id: string;
  heading: string;
  level: 2 | 3;
  blocks: ContentBlock[];
}

export interface ParsedContent {
  title: string;
  subtitle: string;
  abstract: string;
  sections: Section[];
  references: Reference[];
  tocItems: { id: string; heading: string; level: 2 | 3 }[];
}

/* ------------------------------------------------------------------ */
/*  Heading Map — manually curated from the document analysis          */
/* ------------------------------------------------------------------ */

interface HeadingDef {
  lineIndex: number; // 0-based index
  level: 2 | 3;
  heading: string;
}

const HEADINGS: HeadingDef[] = [
  // Line 2 (0-indexed: 1)
  { lineIndex: 1, level: 2, heading: "Dẫn Nhập: Nền Tảng Bản Thể Luận Của Tình Yêu Trong Cảnh Vực Đức Tin" },
  // Line 5 (0-indexed: 4)
  { lineIndex: 4, level: 2, heading: "Chiều Kích Thần Học Của Tình Yêu: Sự Giao Thoa Và Thăng Hoa Của Eros Và Agape" },
  // Line 7 (0-indexed: 6)
  { lineIndex: 6, level: 3, heading: "Sự Tương Phản Bản Chất Giữa Khát Vọng Chiếm Hữu Và Hồng Ân Tự Hiến" },
  // Line 30 (0-indexed: 29)
  { lineIndex: 29, level: 3, heading: "Sự Dung Hợp Thần Thánh: Khi Eros Được Thánh Hóa Trong Agape" },
  // Line 33 (0-indexed: 32)
  { lineIndex: 32, level: 3, heading: "Sự Hữu Hình Hóa Tình Yêu: Biến Cố Thập Giá Và Bí Tích Thánh Thể" },
  // Line 36 (0-indexed: 35)
  { lineIndex: 35, level: 2, heading: "Cấu Trúc Tương Quan Bản Thể: Con Người Là Hình Ảnh Thiên Chúa Ba Ngôi (Imago Dei)" },
  // Line 38 (0-indexed: 37)
  { lineIndex: 37, level: 3, heading: "Mầu Nhiệm Ba Ngôi: Nguyên Lý Của Sự Phân Biệt Trong Hiệp Nhất Tuyệt Đối" },
  // Line 41 (0-indexed: 40)
  { lineIndex: 40, level: 3, heading: "Nhân Học Công Giáo: Tiến Trình Hướng Tới Sự Trọn Hảo Của Hình Ảnh Thiên Chúa" },
  // Line 62 (0-indexed: 61)
  { lineIndex: 61, level: 3, heading: "Hôn Nhân Và Gia Đình: Phản Chiếu Tình Yêu Ba Ngôi Tại Gia" },
  // Line 66 (0-indexed: 65)
  { lineIndex: 65, level: 2, heading: "Học Thuyết Xã Hội Công Giáo: Chiều Kích Xã Hội Của Tương Quan" },
  // Line 68 (0-indexed: 67)
  { lineIndex: 67, level: 3, heading: "Các Nguyên Tắc Kiến Tạo Trật Tự Xã Hội Luân Lý" },
  // Line 96 (0-indexed: 95)
  { lineIndex: 95, level: 3, heading: "Tình Huynh Đệ Đại Đồng: Tiếng Gọi Khẩn Thiết Từ Fratelli Tutti" },
  // Line 100 (0-indexed: 99)
  { lineIndex: 99, level: 3, heading: "Bác Ái Trong Chân Lý: Trục Tọa Độ Kinh Tế Học Luân Lý Của Caritas in Veritate" },
  // Line 103 (0-indexed: 102)
  { lineIndex: 102, level: 2, heading: "Cách Ta Sống: Biến Đổi Hệ Hình Và Thách Đố Mục Vụ Tại Việt Nam" },
  // Line 105 (0-indexed: 104)
  { lineIndex: 104, level: 3, heading: "Sự Tiến Hóa Trong Lối Sống: Từ \"Theo Đạo\", \"Giữ Đạo\" Đến \"Sống Đạo\"" },
  // Line 110 (0-indexed: 109)
  { lineIndex: 109, level: 3, heading: "Các Thách Đố Đương Đại: Đô Thị Hóa, Đổ Vỡ Gia Đình Và Khủng Hoảng Ơn Gọi" },
  // Line 117 (0-indexed: 116)
  { lineIndex: 116, level: 2, heading: "Thực Hành Mục Vụ: Bác Ái Tích Cực, Chăm Sóc Di Dân Và Phân Định Lương Tâm" },
  // Line 126 (0-indexed: 125)
  { lineIndex: 125, level: 2, heading: "Kết Luận" },
];

/* ------------------------------------------------------------------ */
/*  Table regions (0-based inclusive line indices)                      */
/* ------------------------------------------------------------------ */

interface TableRegion {
  headerStart: number;
  headerEnd: number;
  bodyStart: number;
  bodyEnd: number;
  colCount: number;
}

const TABLE_REGIONS: TableRegion[] = [
  // Eros vs Agape comparison table (lines 11-28, 0-indexed 10-27)
  // Headers on lines 11-13 (0-indexed 10-12), rows in groups of 3 lines
  { headerStart: 10, headerEnd: 12, bodyStart: 13, bodyEnd: 27, colCount: 3 },
  // Imago Dei table (lines 45-59, 0-indexed 44-58)
  { headerStart: 44, headerEnd: 46, bodyStart: 47, bodyEnd: 58, colCount: 3 },
  // Social Principles table (lines 71-94, 0-indexed 70-93)
  { headerStart: 70, headerEnd: 72, bodyStart: 73, bodyEnd: 93, colCount: 3 },
];

/* ------------------------------------------------------------------ */
/*  Citation processing                                                */
/* ------------------------------------------------------------------ */

/**
 * Convert inline citation numbers (e.g. "text5." or "text12.")
 * to superscript markers: "text<sup data-ref="5" title="Title">5</sup>."
 */
function processCitations(text: string, references: Reference[]): string {
  return text.replace(
    /([a-zA-ZÀ-ỹ\u0300-\u036f\u1EA0-\u1EF9)])(\d{1,2})([.,;:)}\]"\s]|$)/g,
    (match, before, num, after) => {
      const n = parseInt(num, 10);
      if (n >= 1 && n <= 42) {
        const ref = references.find((r) => r.id === n);
        const titleAttr = ref ? ref.title.replace(/"/g, "&quot;") : "";
        return `${before}<sup data-ref="${n}" class="citation" title="${titleAttr}">${n}</sup>${after}`;
      }
      return match;
    }
  );
}

/* ------------------------------------------------------------------ */
/*  Slug generation                                                    */
/* ------------------------------------------------------------------ */

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/["""'']/g, "")
    .replace(/[^\w\sÀ-ỹ\u0300-\u036f\u1EA0-\u1EF9-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .substring(0, 80);
}

/* ------------------------------------------------------------------ */
/*  Table parsing                                                      */
/* ------------------------------------------------------------------ */

function parseTable(lines: string[], region: TableRegion, references: Reference[]): TableData {
  const headerLines = lines.slice(region.headerStart, region.headerEnd + 1);
  const headers = headerLines.map((l) => processCitations(l.trim(), references)).filter(Boolean);

  const bodyLines = lines.slice(region.bodyStart, region.bodyEnd + 1);
  const rows: string[][] = [];
  const rowSize = region.colCount;

  const cells = bodyLines.map((l) => l.trim()).filter(Boolean);
  for (let i = 0; i < cells.length; i += rowSize) {
    const row = cells.slice(i, i + rowSize);
    if (row.length === rowSize) {
      rows.push(row.map((cell) => processCitations(cell, references)));
    }
  }

  return { headers, rows };
}

/* ------------------------------------------------------------------ */
/*  Reference parsing                                                  */
/* ------------------------------------------------------------------ */

function parseReferences(lines: string[]): Reference[] {
  // References start at line 132 (0-indexed: 131) through 173 (0-indexed: 172)
  const refLines = lines.slice(131, 173);
  const refs: Reference[] = [];

  refLines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (!trimmed) return;

    // Each reference line has format: TITLE, URL
    // Split on the last comma+space before http
    const urlMatch = trimmed.match(/(https?:\/\/[^\s]+)/);
    const url = urlMatch ? urlMatch[1] : "";
    const title = url
      ? trimmed.replace(`, ${url}`, "").replace(url, "").trim()
      : trimmed;

    refs.push({
      id: idx + 1,
      title: title.replace(/,$/, "").trim(),
      url,
    });
  });

  return refs;
}

/* ------------------------------------------------------------------ */
/*  Line classification helpers                                        */
/* ------------------------------------------------------------------ */

function isHeadingLine(lineIndex: number): HeadingDef | undefined {
  return HEADINGS.find((h) => h.lineIndex === lineIndex);
}

function isInTableRegion(lineIndex: number): boolean {
  return TABLE_REGIONS.some(
    (r) => lineIndex >= r.headerStart && lineIndex <= r.bodyEnd
  );
}

function isReferenceRegion(lineIndex: number): boolean {
  return lineIndex >= 130; // line 131+ (0-indexed 130+)
}

/* ------------------------------------------------------------------ */
/*  Main parser                                                        */
/* ------------------------------------------------------------------ */

export function parseContent(): ParsedContent {
  const filePath = path.join(process.cwd(), "YTCG.md");
  const raw = fs.readFileSync(filePath, "utf-8");
  const lines = raw.split(/\r?\n/);

  const title = "Yêu, Tương Quan và Cách Ta Sống";
  const subtitle = "Phân Tích Thần Học Và Luân Lý Xã Hội Công Giáo";
  const abstract =
    "Nghiên cứu toàn diện về nền tảng thần học của tình yêu, cấu trúc tương quan bản thể và thực hành mục vụ trong đời sống Kitô hữu Việt Nam đương đại.";

  // Parse references FIRST so we can use them for citations
  const references = parseReferences(lines);

  // Pre-parse all tables
  const tableMap = new Map<number, TableData>();
  for (const region of TABLE_REGIONS) {
    tableMap.set(region.headerStart, parseTable(lines, region, references));
  }

  // Build sections
  const sections: Section[] = [];
  let currentSection: Section | null = null;
  let isFirstParagraphInSection = false;

  for (let i = 0; i < lines.length; i++) {
    // Skip title line (line 1, index 0)
    if (i === 0) continue;

    // Skip reference region
    if (isReferenceRegion(i)) continue;

    // Check if this is a heading
    const headingDef = isHeadingLine(i);
    if (headingDef) {
      currentSection = {
        id: slugify(headingDef.heading),
        heading: headingDef.heading,
        level: headingDef.level,
        blocks: [],
      };
      sections.push(currentSection);
      isFirstParagraphInSection = true;
      continue;
    }

    // Skip lines inside table regions
    if (isInTableRegion(i)) {
      const tableData = tableMap.get(i);
      if (tableData && currentSection) {
        currentSection.blocks.push({ type: "table", data: tableData });
      }
      continue;
    }

    // Regular content lines
    const trimmed = lines[i].trim();
    if (!trimmed) continue;

    if (currentSection) {
      if (trimmed.startsWith("> ")) {
        const quoteText = processCitations(trimmed.substring(2).trim(), references);
        currentSection.blocks.push({
          type: "pull-quote",
          text: quoteText,
        });
      } else {
        const processedText = processCitations(trimmed, references);
        currentSection.blocks.push({
          type: "paragraph",
          text: processedText,
          dropCap: isFirstParagraphInSection,
        });
        isFirstParagraphInSection = false;
      }
    }
  }

  // Build TOC items
  const tocItems = sections
    .filter((s) => s.heading !== "Kết Luận")
    .map((s) => ({
      id: s.id,
      heading: s.heading,
      level: s.level,
    }));

  return {
    title,
    subtitle,
    abstract,
    sections,
    references,
    tocItems,
  };
}
