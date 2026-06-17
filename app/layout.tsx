import type { Metadata } from "next";
import { Lora } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ReadingProvider } from "@/components/ReadingProvider";
import ReadingSettings from "@/components/ReadingSettings";

const lora = Lora({
  variable: "--font-lora-var",
  subsets: ["latin", "latin-ext", "vietnamese"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tuananhhusc.github.io/Yeu-Tuong-Quan-Va-Cach-Ta-Song"),
  title: "Yêu, Tương Quan và Cách Ta Sống — Phân Tích Thần Học Và Luân Lý Xã Hội",
  description:
    "Nghiên cứu toàn diện về nền tảng thần học của tình yêu, cấu trúc tương quan bản thể và thực hành mục vụ trong đời sống Kitô hữu Việt Nam đương đại. Dựa trên các văn kiện Huấn quyền: Deus Caritas Est, Caritas in Veritate, Amoris Laetitia, và Fratelli Tutti.",
  keywords: [
    "thần học công giáo",
    "tình yêu",
    "eros agape",
    "học thuyết xã hội công giáo",
    "imago dei",
    "ba ngôi",
    "amoris laetitia",
    "fratelli tutti",
    "deus caritas est",
    "giáo hội việt nam",
  ],
  authors: [{ name: "Nghiên cứu Thần học" }],
  openGraph: {
    title: "Yêu, Tương Quan và Cách Ta Sống — Phân Tích Thần Học Và Luân Lý Xã Hội",
    description:
      "Nghiên cứu toàn diện về nền tảng thần học của tình yêu, cấu trúc tương quan bản thể và thực hành mục vụ trong đời sống Kitô hữu Việt Nam đương đại.",
    type: "article",
    locale: "vi_VN",
    url: "https://yeutuongquan.vercel.app",
    siteName: "Nghiên cứu Thần học Công giáo",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Yêu, Tương Quan và Cách Ta Sống - Phân Tích Thần Học",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yêu, Tương Quan và Cách Ta Sống — Phân Tích Thần Học Và Luân Lý Xã Hội",
    description:
      "Nghiên cứu toàn diện về nền tảng thần học của tình yêu, cấu trúc tương quan bản thể và thực hành mục vụ trong đời sống Kitô hữu Việt Nam đương đại.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    headline: "Yêu, Tương Quan và Cách Ta Sống",
    description: "Nghiên cứu toàn diện về nền tảng thần học của tình yêu, cấu trúc tương quan bản thể và thực hành mục vụ trong đời sống Kitô hữu Việt Nam đương đại.",
    author: {
      "@type": "Person",
      name: "Nghiên cứu Thần học",
    },
    publisher: {
      "@type": "Organization",
      name: "Giáo hội Công giáo Việt Nam",
    },
    about: [
      { "@type": "Thing", name: "Thần học Công giáo" },
      { "@type": "Thing", name: "Luân lý xã hội" },
      { "@type": "Thing", name: "Tình yêu" }
    ]
  };

  return (
    <html
      lang="vi"
      className={`${lora.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#F9F8F6] dark:bg-[#111827] text-[#1F2937] dark:text-[#E5E7EB] transition-colors">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <ReadingProvider>
            <ReadingSettings />
            {children}
          </ReadingProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
