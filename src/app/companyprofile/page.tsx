"use client";

import React, { useState, useEffect, lazy, Suspense } from "react";
import HeroNavbar from "@/components/HeroNavbar";
import { useTheme } from "next-themes";

const Document = lazy(() => import("react-pdf").then((mod) => ({ default: mod.Document })));
const Page = lazy(() => import("react-pdf").then((mod) => ({ default: mod.Page })));

export default function CompanyProfile() {
  const { theme } = useTheme();
  const [numPages, setNumPages] = useState<number | null>(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const isDark = theme === "dark";

  useEffect(() => {
    // 2. Worker ko client-side par hi load karna hai
    import("react-pdf").then((pdfjs) => {
      pdfjs.pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.pdfjs.version}/build/pdf.worker.min.mjs`;
    });

    const updateWidth = () => {
      const element = document.getElementById("pdf-container");
      if (element) {
        setContainerWidth(element.clientWidth);
      }
    };

    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  function onDocumentLoadSuccess({ numPages }: { numPages: number }) {
    setNumPages(numPages);
  }

  return (
    <main className="relative min-h-screen bg-white dark:bg-neutral-950 font-sans">
      <HeroNavbar />

      {/* Background Texture */}
      <div
        className={`fixed inset-0 opacity-[0.04] ${
          isDark ? "opacity-[0.08]" : "opacity-[0.04]"
        } pointer-events-none z-[0]`}
        style={{
          backgroundImage: `linear-gradient(${
            isDark ? "#fff" : "#000"
          } 1px, transparent 1px), linear-gradient(90deg, ${
            isDark ? "#fff" : "#000"
          } 1px, transparent 1px)`,
          backgroundSize: "10px 10px",
          transition: "background-position 0.1s ease-out",
        }}
      />

      <div className="absolute inset-0 grid grid-cols-12 grid-rows-6 pointer-events-none z-[0]">
        <div className="col-start-3 row-span-full w-[1px] h-full bg-neutral-800 dark:bg-neutral-200 opacity-[0.1] hidden md:block"></div>
        <div className="col-start-11 row-span-full w-[1px] h-full bg-neutral-800 dark:bg-neutral-200 opacity-[0.1] hidden md:block"></div>
      </div>

      <div className="relative z-10 pt-24 pb-12 flex flex-col items-center px-4">
        <div className="w-full max-w-5xl mb-6 flex justify-between items-center border-b border-neutral-200 dark:border-neutral-800 pb-4">
          <h1 className="text-sm font-bold uppercase tracking-widest text-[#E30A5C]">
            Webkik <span className="text-neutral-900 dark:text-white">Company Profile</span>
          </h1>
        </div>

        {/* PDF Container */}
        <div
          id="pdf-container"
          className="w-full max-w-5xl shadow-2xl rounded-xl overflow-hidden bg-white dark:bg-neutral-900"
        >
          <Suspense fallback={<div className="h-[60vh] flex items-center justify-center">Initializing PDF Engine...</div>}>
          <Document
            file="/webkik-Profile.pdf"
            onLoadSuccess={onDocumentLoadSuccess}
            onLoadError={(error) => console.error("PDF Load Error:", error)}
            className="flex flex-col items-center"
            loading={
              <div className="h-[60vh] flex flex-col items-center justify-center">
                <div className="w-10 h-10 border-4 border-[#E30A5C] border-t-transparent rounded-full animate-spin mb-4"></div>
                <p className="text-xs font-bold uppercase animate-pulse">Loading Profile...</p>
              </div>
            }
          >
            {Array.from(new Array(numPages), (el, index) => (
              <div key={`page_${index + 1}`} className="w-full mb-4 border-b border-neutral-100 dark:border-neutral-800 last:border-0">
                <Page
                  pageNumber={index + 1}
                  width={containerWidth || 800}
                  renderAnnotationLayer={false}
                  renderTextLayer={false}
                  className="mx-auto"
                />
              </div>
            ))}
          </Document>
          </Suspense>
        </div>
      </div>
    </main>
  );
}
