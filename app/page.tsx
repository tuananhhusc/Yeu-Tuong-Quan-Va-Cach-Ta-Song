import { parseContent } from "@/lib/parseContent";
import ReadingProgressBar from "@/components/ReadingProgressBar";
import HeroSection from "@/components/HeroSection";
import TableOfContents from "@/components/TableOfContents";
import MarkdownRenderer from "@/components/MarkdownRenderer";
import ReferencesSection from "@/components/ReferencesSection";
import Footer from "@/components/Footer";

export default function Home() {
  const { title, subtitle, abstract, sections, references, tocItems } =
    parseContent();

  return (
    <>
      <ReadingProgressBar />

      <HeroSection title={title} subtitle={subtitle} abstract={abstract} />

      <div id="content" className="relative">
        {/* Main layout: TOC sidebar + content area */}
        <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-8">
          <div className="flex gap-8">
            {/* Sticky TOC sidebar — desktop only */}
            <aside className="hidden lg:block w-72 shrink-0">
              <div className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto toc-scroll pb-8 pt-12">
                <TableOfContents items={tocItems} mode="desktop" />
              </div>
            </aside>

            {/* Main content column */}
            <main className="min-w-0 flex-1 max-w-3xl mx-auto pb-16 pt-12">
              <MarkdownRenderer sections={sections} />

              <div className="mt-20">
                <ReferencesSection references={references} />
              </div>
            </main>

            {/* Right spacing for visual balance on xl+ screens */}
            <div className="hidden xl:block w-16 shrink-0" />
          </div>
        </div>
      </div>

      {/* Mobile TOC — floating button, visible on small screens */}
      <TableOfContents items={tocItems} mode="mobile" />

      <Footer />
    </>
  );
}
