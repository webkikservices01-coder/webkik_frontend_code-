"use client";

import React, { useState, useEffect, useCallback } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion, PanInfo } from "framer-motion";
import Link from "@/shims/next-link";
import Image from "@/shims/next-image";
// Import data sources from your constants file
import { projects, caseStudies } from "@/constants";

type TabType = "design" | "development" | "marketing";

const tabs = [
  { id: "design" as TabType, label: "Design" },
  { id: "development" as TabType, label: "Development" },
  { id: "marketing" as TabType, label: "Marketing" },
];

export default function ProjectsShowcase() {
  // --- Projects Slider State ---
  const [activeTab, setActiveTab] = useState<TabType>("design");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // --- Case Studies Slider State ---
  const [caseStudyIndex, setCaseStudyIndex] = useState(0);
  const [isCaseStudyPaused, setIsCaseStudyPaused] = useState(false);

  // --- Shared Layout State ---
  const [visibleItems, setVisibleItems] = useState(3);

 const filteredProjects = projects.filter(
    (project) => project.type === activeTab
  );

  // Responsive breakpoints matching the global grid layout
  useEffect(() => {
    const updateVisible = () => {
      if (window.innerWidth >= 1024) setVisibleItems(3);
      else if (window.innerWidth >= 768) setVisibleItems(2);
      else setVisibleItems(1);
    };

    updateVisible();
    window.addEventListener("resize", updateVisible);
    return () => window.removeEventListener("resize", updateVisible);
  }, []);

  // ================= PROJECTS SLIDER LOGIC =================
  const maxIndex = Math.max(0, filteredProjects.length - visibleItems);
  const isSlidable = filteredProjects.length > visibleItems;

  const handleNext = useCallback(() => {
    if (!isSlidable) return;
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex, isSlidable]);

  const handlePrev = useCallback(() => {
    if (!isSlidable) return;
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex, isSlidable]);

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const swipeThreshold = 50;
    if (info.offset.x < -swipeThreshold) handleNext();
    else if (info.offset.x > swipeThreshold) handlePrev();
  };

  useEffect(() => {
    if (!isSlidable || isPaused) return;
    const timer = setInterval(() => handleNext(), 10000);
    return () => clearInterval(timer);
  }, [isSlidable, handleNext, isPaused]);

  useEffect(() => {
    setCurrentIndex(0);
  }, [activeTab]);

  // ================= CASE STUDIES SLIDER LOGIC =================
  const maxCaseStudyIndex = Math.max(0, caseStudies.length - visibleItems);
  const isCaseStudySlidable = caseStudies.length > visibleItems;

  const handleCaseStudyNext = useCallback(() => {
    if (!isCaseStudySlidable) return;
    setCaseStudyIndex((prev) => (prev >= maxCaseStudyIndex ? 0 : prev + 1));
  }, [maxCaseStudyIndex, isCaseStudySlidable]);

  const handleCaseStudyPrev = useCallback(() => {
    if (!isCaseStudySlidable) return;
    setCaseStudyIndex((prev) => (prev <= 0 ? maxCaseStudyIndex : prev - 1));
  }, [maxCaseStudyIndex, isCaseStudySlidable]);

  const handleCaseStudyDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const swipeThreshold = 50;
    if (info.offset.x < -swipeThreshold) handleCaseStudyNext();
    else if (info.offset.x > swipeThreshold) handleCaseStudyPrev();
  };

  useEffect(() => {
    if (!isCaseStudySlidable || isCaseStudyPaused) return;
    const timer = setInterval(() => handleCaseStudyNext(), 10000);
    return () => clearInterval(timer);
  }, [isCaseStudySlidable, handleCaseStudyNext, isCaseStudyPaused]);

  return (
    <>
      <style dangerouslySetInnerHTML={{
        __html: `
        .slider-wrapper {
          --slide-shift: calc(100% + 24px); 
        }
        @media (min-width: 768px) {
          .slider-wrapper { --slide-shift: calc(50% + 12px); }
        }
        @media (min-width: 1024px) {
          .slider-wrapper { --slide-shift: calc(33.333333% + 8px); }
        }
      `}} />

      {/* ================= PROJECTS SECTION ================= */}
      <section className="px-4 md:px-8 font-sans bg-transparent" id="projects">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center justify-center mb-10">
            <motion.h2 className="text-3xl md:text-5xl font-bold text-center text-[#E30A5C] mb-6 tracking-tight">
              Projects
            </motion.h2>
            
            {/* --- RESPONSIVE TABS (FORCED IN ONE ROW) --- */}
            <div className="w-full overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
              <div className="flex flex-nowrap gap-2 sm:gap-3 justify-start sm:justify-center min-w-max mx-auto pb-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-5 py-2.5 md:px-6 md:py-3 rounded-lg text-sm md:text-base font-bold transition-all duration-300 ${
                      activeTab === tab.id
                        ? "bg-[#E30A5C] text-white shadow-lg"
                        : "bg-neutral-100 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-800"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

         <div className="relative w-full overflow-hidden pb-4">
            <motion.div
              key={activeTab} // <-- ADD THIS KEY HERE
              className="flex gap-6 slider-wrapper justify-start items-stretch cursor-grab active:cursor-grabbing"
              animate={{ x: isSlidable ? `calc(-${currentIndex} * var(--slide-shift))` : "0%" }}
              transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
              drag={isSlidable ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.15}
              onDragEnd={handleDragEnd}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onTouchStart={() => setIsPaused(true)}
              onTouchEnd={() => setIsPaused(false)}
            >
              {filteredProjects.map((project) => (
                <div
                  key={project.id} // Ab yahan unique ID hogi toh crash nahi karega
                  className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333333%-16px)] shrink-0 pointer-events-none sm:pointer-events-auto"
                >
                  <ProjectCard project={project} />
                </div>
              ))}
            </motion.div>
          </div>

        </div>
      </section>

      {/* ================= CASE STUDIES SECTION ================= */}
      <section className="px-4 md:px-8 font-sans bg-transparent" id="case-studies">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center justify-center mb-10">
            <motion.h2 className="text-3xl md:text-5xl font-bold text-center text-[#E30A5C] tracking-tight">
              Case Studies
            </motion.h2>
          </div>

          {/* Case Studies Slider Container */}
          <div className="relative w-full overflow-hidden pb-4">
            <motion.div
              className="flex gap-6 slider-wrapper justify-start items-stretch cursor-grab active:cursor-grabbing"
              animate={{ x: isCaseStudySlidable ? `calc(-${caseStudyIndex} * var(--slide-shift))` : "0%" }}
              transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
              drag={isCaseStudySlidable ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.15}
              onDragEnd={handleCaseStudyDragEnd}
              onMouseEnter={() => setIsCaseStudyPaused(true)}
              onMouseLeave={() => setIsCaseStudyPaused(false)}
              onTouchStart={() => setIsCaseStudyPaused(true)}
              onTouchEnd={() => setIsCaseStudyPaused(false)}
            >
              {caseStudies.map((study) => (
                <div
                  key={study.id}
                  className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333333%-16px)] shrink-0 pointer-events-none sm:pointer-events-auto"
                >
                  <CaseStudyCard study={study} />
                </div>
              ))}
            </motion.div>
          </div>

        </div>
      </section>
    </>
  );
}

// Project Card Component
function ProjectCard({ project }: any) {
  return (
    <Link href={project.link || "#"} target="_blank" className="group block h-full">
      <div className="flex flex-col h-full bg-white dark:bg-neutral-900 rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
        <div className="relative w-full aspect-video overflow-hidden bg-neutral-900 border-b border-neutral-100 dark:border-neutral-800">
          <Image
            src={project.thumbnail || project.image}
            alt={project.title}
            fill
            draggable={false}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 pointer-events-none"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>
        <div className="p-5 md:p-6 flex flex-col flex-grow">
          <h3 className="text-xl md:text-2xl font-bold text-[#E30A5C] mb-2 md:mb-3 tracking-tight">
            {project.title}
          </h3>
          <p className="text-sm md:text-base text-neutral-600 dark:text-neutral-400 mb-5 md:mb-6 flex-grow leading-relaxed line-clamp-3">
            {project.description}
          </p>
          <div className="flex items-center justify-between mt-auto">
            <div className="flex flex-wrap gap-2">
              <span className="bg-gradient-to-r from-[#E30A5C] to-[#B81D9B] text-[10px] md:text-xs text-white font-bold px-2.5 py-1 md:px-3 md:py-1.5 rounded uppercase tracking-wider shadow-sm">
                {project.technologies?.[0] || "Web Design"}
              </span>
              {project.technologies?.[1] && (
                <span className="bg-gradient-to-r from-[#D5147D] to-[#9B21B2] text-[10px] md:text-xs text-white font-bold px-2.5 py-1 md:px-3 md:py-1.5 rounded uppercase tracking-wider shadow-sm">
                  {project.technologies[1]}
                </span>
              )}
            </div>
            <ArrowUpRight className="text-[#E30A5C] w-5 h-5 md:w-6 md:h-6 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </div>
        </div>
      </div>
    </Link>
  );
}

// Case Study Card Component
function CaseStudyCard({ study }: any) {
  return (
    <div className="flex flex-col h-full bg-white dark:bg-neutral-900 rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      
      {/* Image Container */}
      <div className="relative w-full aspect-video overflow-hidden bg-neutral-100 dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800">
        <Image
          src={study.image}
          alt={study.title}
          fill
          draggable={false}
          className="object-cover pointer-events-none"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>

      {/* Content Area */}
      <div className="p-5 md:p-6 flex flex-col items-start flex-grow">
        
        {/* Project/Brand Name Badge */}
        <h3 className="text-xl md:text-2xl font-medium text-[#E30A5C] mb-2 md:mb-3 tracking-tight">
           {study.projectName || study.brand || "Project"}
         </h3>

        {/* Case Study Title */}
        <h3 className="text-sm md:text-lg font-bold text-neutral-800 dark:text-neutral-200 mb-5 md:mb-6 flex-grow leading-relaxed tracking-tight">
          {study.title}
        </h3>

        {/* Action Button */}
        <Link
          href={study.link || "#"}
          className="w-full sm:w-auto text-center px-5 py-2 md:px-6 md:py-2.5 rounded text-white text-xs md:text-sm font-medium transition-all duration-300 shadow-sm hover:shadow-md hover:opacity-90 bg-gradient-to-r from-[#E30A5C] to-[#9900FF]"
        >
          View Case Study
        </Link>
      </div>
    </div>
  );
}