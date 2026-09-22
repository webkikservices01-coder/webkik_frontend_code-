// "use client";

// import React, { useState, useRef, useEffect, useMemo } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { ArrowUpRight, Search, X, MapPin } from "lucide-react";
// import Link from "@/shims/next-link";
// import { useTheme } from "next-themes";

// // Data aur Components
// import { projects, Project } from "@/constants/projectsData";
// import HeroNavbar from "@/components/HeroNavbar";
// import Footer from "@/components/Footer";

// // --- Hierarchical Data Structure ---
// const mainCategories = [
//   { id: "all", label: "All Work" },
//   { id: "mobile", label: "Mobile Apps" },
//   { id: "web", label: "Websites" },
//   { id: "ecommerce", label: "E-Commerce" },
//   { id: "marketing", label: "Digital Marketing" },
// ];

// const subCategoriesMap: Record<string, { id: string, label: string }[]> = {
//   all: [{ id: "all", label: "All Projects" }, 
//     // { id: "case-studies", label: "Case Studies" }
//   ],
//   mobile: [{ id: "all", label: "All" }, { id: "react-native", label: "React Native" }, { id: "flutter", label: "Flutter" }],
//   web: [
//     { id: "all", label: "All" },
//     { id: "real-estate", label: "Real Estate" },
//     { id: "healthcare", label: "Healthcare" },
//     // { id: "education", label: "Education" },
//     { id: "certification", label: "Certification" },
//     { id: "restaurant", label: "Restaurant" },
//     { id: "finance", label: "Finance" }
//   ],
//   ecommerce: [{ id: "all", label: "All" }, { id: "fashion", label: "Fashion" }, { id: "jewelry", label: "Jewelry" }, { id: "furniture", label: "Furniture" }],
//   marketing: [{ id: "all", label: "All" }, { id: "social-media", label: "Social Media" }, { id: "seo", label: "SEO" }],
// };

// export default function AllProjectsPage() {
//   const [activeMain, setActiveMain] = useState("all");
//   const [activeSub, setActiveSub] = useState("all");
//   const [searchQuery, setSearchQuery] = useState("");
//   const featuredRef = useRef<HTMLDivElement>(null);
//   const { theme } = useTheme();
//   const isDark = theme === "dark";

//   // Reset Sub-category when Main changes
//   useEffect(() => {
//     setActiveSub("all");
//   }, [activeMain]);

//   // --- Filtering Logic ---
//   const filteredProjects = useMemo(() => {
//     return projects.filter((p) => {
//       const matchesMain = activeMain === "all" || p.type === activeMain;
//       // Note: Data mein 'subType' key use ho rahi hai
//       const matchesSub = activeSub === "all" || p.subType === activeSub;
      
//       const searchLower = searchQuery.toLowerCase();
//       const matchesSearch = 
//         p.title.toLowerCase().includes(searchLower) || 
//         p.description.toLowerCase().includes(searchLower) ||
//         p.location.toLowerCase().includes(searchLower); // Search by location also

//       return matchesMain && matchesSub && matchesSearch;
//     });
//   }, [activeMain, activeSub, searchQuery]);

//   return (
//     <main className="min-h-screen bg-white dark:bg-[#050505] pt-32 font-sans relative overflow-x-hidden">
//       <HeroNavbar />

//       {/* --- BACKGROUND TEXTURE --- */}
//       <div className={`fixed inset-0 pointer-events-none z-[0] ${isDark ? "opacity-[0.08]" : "opacity-[0.04]"}`}
//         style={{
//           backgroundImage: `linear-gradient(${isDark ? "#fff" : "#000"} 1px, transparent 1px), linear-gradient(90deg, ${isDark ? "#fff" : "#000"} 1px, transparent 1px)`,
//           backgroundSize: "10px 10px",
//         }}
//       />

//       <div className="max-w-7xl mx-auto px-4 relative z-10 pb-20">
        
//         {/* Header & Search */}
//         <div className="mb-12 md:flex md:justify-between items-end">
//           <h1 className="text-6xl md:text-8xl font-light tracking-tighter mb-8 md:mb-0 text-neutral-900 dark:text-white">
//             Our <span className="text-[#E30A5C]">Work</span>
//           </h1>
          
//           <div className="flex flex-col gap-6 items-start md:items-end">
//             <div className="relative w-full md:w-96 group">
//               <Search className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${searchQuery ? 'text-[#E30A5C]' : 'text-neutral-400'}`} size={18} />
//               <input 
//                 type="text" 
//                 placeholder="Search by title, tech, or location..." 
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//                 className="w-full pl-12 pr-12 py-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-900/80 outline-none focus:border-[#E30A5C] transition-all shadow-sm"
//               />
//               <AnimatePresence>
//                 {searchQuery && (
//                   <motion.button 
//                     initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}
//                     onClick={() => setSearchQuery("")}
//                     className="absolute right-4 top-1/4 -translate-y-1/2 p-1.5 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-full transition-all text-neutral-400"
//                   >
//                     <X size={16} />
//                   </motion.button>
//                 )}
//               </AnimatePresence>
//             </div>

//             <AnimatePresence>
//               {searchQuery && (
//                 <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-2 text-sm text-neutral-500 bg-neutral-50 dark:bg-neutral-900 px-4 py-2 rounded-full border border-neutral-100 dark:border-neutral-800">
//                   <div className="w-1.5 h-1.5 rounded-full bg-[#E30A5C] animate-pulse" />
//                   <span>Found <span className="text-[#E30A5C] font-bold">{filteredProjects.length}</span> results</span>
//                 </motion.div>
//               )}
//             </AnimatePresence>
//           </div>
//         </div>

//         {/* --- DUAL LAYER FILTER --- */}
//         <div className="mb-16 space-y-6 bg-neutral-50/50 dark:bg-neutral-900/30 p-4 rounded-2xl border border-neutral-100 dark:border-neutral-800 shadow-sm">
//           {/* Main Categories */}
//           <div className="flex flex-wrap justify-start gap-8 border-b border-neutral-100 dark:border-neutral-900 pb-4">
//             {mainCategories.map((cat) => (
//               <button
//                 key={cat.id}
//                 onClick={() => setActiveMain(cat.id)}
//                 className={`text-sm font-medium transition-colors ${
//                   activeMain === cat.id ? "text-[#E30A5C] font-bold" : "text-neutral-500 hover:text-neutral-800 dark:hover:text-white"
//                 }`}
//               >
//                 {cat.label}
//               </button>
//             ))}
//           </div>

//           {/* Sub Categories (Pills) */}
//           <motion.div layout className="flex flex-wrap gap-3">
//             {subCategoriesMap[activeMain]?.map((sub) => (
//               <button
//                 key={sub.id}
//                 onClick={() => setActiveSub(sub.id)}
//                 className={`px-5 py-2 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all ${
//                   activeSub === sub.id 
//                     ? "bg-[#E30A5C] text-white"
//                     : "bg-white dark:bg-neutral-800 text-neutral-400 border border-neutral-200 dark:border-neutral-700 hover:border-[#E30A5C]"
//                 }`}
//               >
//                 {sub.label}
//               </button>
//             ))}
//           </motion.div>
//         </div>

//         {/* --- Projects Grid --- */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//           <AnimatePresence mode="popLayout">
//             {filteredProjects.map((p) => (
//               <motion.div 
//                 layout
//                 key={p.id} 
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, scale: 0.95 }}
//                 className="group cursor-pointer p-4 rounded-2xl border border-neutral-100 dark:border-neutral-800 transition-all backdrop-blur-sm shadow-sm hover:shadow-xl hover:border-[#E30A5C]/30 dark:hover:bg-neutral-900/50"
//               >
//                 {/* Image Container */}
//                 <div className="relative aspect-video overflow-hidden rounded-xl mb-4 border border-neutral-100 dark:border-neutral-800">
//                   <Link href={p.link} target="_blank" className="block w-full h-full">
//                     <img 
//                       src={p.thumbnail || p.image} 
//                       className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
//                       alt={p.title + " - Webkik Services"} 
//                     />
                    
//                     <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//                       <div className="bg-white dark:bg-neutral-900 p-3 rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
//                         <ArrowUpRight className="w-5 h-5 text-[#E30A5C]" />
//                       </div>
//                       <span className="mt-2 text-white text-[10px] font-bold uppercase tracking-widest">
//                         View Project
//                       </span>
//                     </div>
//                   </Link>
//                 </div>

//                 {/* Project Info with Location */}
//                 <div className="space-y-2">
//                   <h2 className="text-xl font-bold text-neutral-900 dark:text-white group-hover:text-[#E30A5C] transition-colors">
//                     {p.title}
//                   </h2>

//                   <div className="flex items-center gap-2 text-[12px] font-bold text-[#E30A5C] uppercase tracking-widest pb-3">
//                     <MapPin size={12} />
//                     {p.location}
//                   </div>
                  
//                   <p className="text-sm text-neutral-500 line-clamp-2 leading-relaxed font-sans">
//                     {p.description}
//                   </p>

//                   {/* Technologies Tags */}
//                   {/* <div className="flex flex-wrap gap-2 pt-2">
//                     {p.technologies.slice(0, 3).map((tech, idx) => (
//                       <span key={idx} className="text-[10px] px-2 py-1 rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-400">
//                         {tech}
//                       </span>
//                     ))}
//                   </div> */}
//                 </div>
//               </motion.div>
//             ))}
//           </AnimatePresence>
//         </div>

//         {/* Empty State */}
//         {filteredProjects.length === 0 && (
//           <div className="py-20 text-center">
//             <p className="text-neutral-500 italic">No projects found matching your criteria.</p>
//           </div>
//         )}
//       </div>

//       <Footer />
//     </main>
//   );
// }






"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Search, X, MapPin } from "lucide-react";
import Link from "@/shims/next-link";
import { useTheme } from "next-themes";

// Data aur Components
import { projects, Project } from "@/constants/projectsData";
import HeroNavbar from "@/components/HeroNavbar";
import Footer from "@/components/Footer";
import HighlightText from "@/components/HighlightText";
import LazyVideo from "@/components/LazyVideo";
import { usePageH1 } from "@/seo/usePageH1";

// --- Hierarchical Data Structure (UPDATED) ---
const mainCategories = [
  { id: "all", label: "All Work" },
  { id: "web", label: "Websites" },
  { id: "ecommerce", label: "E-Commerce" },
  { id: "uiux", label: "UI/UX Design" }, // Naya category add kiya
  { id: "marketing", label: "Digital Marketing" },
  { id: "mobile", label: "Mobile Apps" },
];

// Saare subTypes ab data ke according mapped hain
const subCategoriesMap: Record<string, { id: string, label: string }[]> = {
  all: [{ id: "all", label: "All Projects" }],
  web: [
    { id: "all", label: "All" },
    { id: "real-estate", label: "Real Estate" },
    { id: "restaurant", label: "Restaurant" },
    { id: "healthcare", label: "Healthcare" },
    { id: "beverages", label: "Beverages" },
    { id: "certification", label: "Certification" },
    { id: "bakery", label: "Bakery" }
  ],
  ecommerce: [
    { id: "all", label: "All" },
    { id: "fashion", label: "Fashion" },
    { id: "jewelry", label: "Jewelry" },
    { id: "furniture", label: "Furniture" },
    { id: "toys", label: "Toys" }
  ],
  uiux: [
    { id: "all", label: "All" },
    { id: "restaurant-ui", label: "Restaurant" },
    { id: "jewelry-ui", label: "Jewelry" },
    { id: "healthcare-ui", label: "Healthcare" },
    { id: "civic-ui", label: "Civic App" },
    { id: "fashion-ui", label: "Fashion" },
    { id: "furniture-ui", label: "Furniture" }
  ],
  marketing: [
    { id: "all", label: "All" },
    { id: "healthcare-marketing", label: "Healthcare" },
    { id: "broadband-marketing", label: "Broadband" },
    { id: "automotive-marketing", label: "Automotive" },
    { id: "industrial-marketing", label: "Industrial" }
  ],
  mobile: [
    { id: "all", label: "All" }, 
    { id: "react-native", label: "React Native" }
  ],
};

export default function AllProjectsPage() {
  const h1 = usePageH1();
  const [activeMain, setActiveMain] = useState("all");
  const [activeSub, setActiveSub] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const featuredRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  // Reset Sub-category when Main changes
  useEffect(() => {
    setActiveSub("all");
  }, [activeMain]);

  // --- Filtering Logic ---
  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const matchesMain = activeMain === "all" || p.type === activeMain;
      const matchesSub = activeSub === "all" || p.subType === activeSub;
      
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch = 
        p.title.toLowerCase().includes(searchLower) || 
        p.description.toLowerCase().includes(searchLower) ||
        p.location.toLowerCase().includes(searchLower); 

      return matchesMain && matchesSub && matchesSearch;
    });
  }, [activeMain, activeSub, searchQuery]);

  return (
    <main className="min-h-screen bg-white dark:bg-[#050505] pt-32 font-sans relative overflow-x-hidden">
      <HeroNavbar />

      {/* --- BACKGROUND TEXTURE --- */}
      <div className={`fixed inset-0 pointer-events-none z-[0] ${isDark ? "opacity-[0.08]" : "opacity-[0.04]"}`}
        style={{
          backgroundImage: `linear-gradient(${isDark ? "#fff" : "#000"} 1px, transparent 1px), linear-gradient(90deg, ${isDark ? "#fff" : "#000"} 1px, transparent 1px)`,
          backgroundSize: "10px 10px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 relative z-10 pb-20">
        
        {/* Header & Search */}
        <div className="mb-12 md:flex md:justify-between items-end">
          <h1 className="text-5xl md:text-7xl font-light tracking-tighter mb-8 md:mb-0 text-neutral-900 dark:text-white">
            <HighlightText text={h1?.text ?? "Our Projects & Portfolio"} highlight="Projects" className="text-[#E30A5C]" />
          </h1>
          
          <div className="flex flex-col gap-6 items-start md:items-end">
            <div className="relative w-full md:w-96 group">
              <Search className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${searchQuery ? 'text-[#E30A5C]' : 'text-neutral-400'}`} size={18} />
              <input 
                type="text" 
                placeholder="Search by title, tech, or location..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-12 py-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-900/80 outline-none focus:border-[#E30A5C] transition-all shadow-sm"
              />
              <AnimatePresence>
                {searchQuery && (
                  <motion.button 
                    initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}
                    onClick={() => setSearchQuery("")}
                    className="absolute right-4 top-1/4 -translate-y-1/2 p-1.5 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-full transition-all text-neutral-400"
                  >
                    <X size={16} />
                  </motion.button>
                )}
              </AnimatePresence>
            </div>

            <AnimatePresence>
              {searchQuery && (
                <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-2 text-sm text-neutral-500 bg-neutral-50 dark:bg-neutral-900 px-4 py-2 rounded-full border border-neutral-100 dark:border-neutral-800">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#E30A5C] animate-pulse" />
                  <span>Found <span className="text-[#E30A5C] font-bold">{filteredProjects.length}</span> results</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* --- DUAL LAYER FILTER --- */}
        <div className="mb-16 space-y-6 bg-neutral-400/10 dark:bg-neutral-900/30 p-4 rounded-2xl border border-neutral-100 dark:border-neutral-800 shadow-sm">
          {/* Main Categories */}
          <div className="flex flex-wrap justify-start gap-3 border-b border-neutral-100 dark:border-neutral-900 pb-4">
            {mainCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveMain(cat.id)}
                className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                  activeMain === cat.id 
                    ? "bg-[#E30A5C] text-white shadow-lg shadow-[#E30A5C]/20"
                    : "bg-white dark:bg-neutral-900 text-neutral-500 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-50 dark:hover:bg-neutral-800 border border-transparent hover:border-neutral-200 dark:hover:border-neutral-700"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Sub Categories (Pills) */}
          <motion.div layout className="flex flex-wrap gap-3 min-h-[40px]">
            {subCategoriesMap[activeMain]?.map((sub) => (
              <button
                key={sub.id}
                onClick={() => setActiveSub(sub.id)}
                className={`px-5 py-2 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all ${
                  activeSub === sub.id 
                    ? "bg-[#E30A5C] text-white"
                    : "bg-white dark:bg-neutral-800 text-neutral-400 border border-neutral-200 dark:border-neutral-700 hover:border-[#E30A5C]"
                }`}
              >
                {sub.label}
              </button>
            ))}
          </motion.div>
        </div>

        {/* --- Projects Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((p) => (
              <motion.div 
                layout
                key={p.id} 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="group cursor-pointer p-4 rounded-2xl border border-neutral-100 dark:border-neutral-800 transition-all backdrop-blur-sm shadow-sm hover:shadow-xl hover:border-[#E30A5C]/30 dark:hover:bg-neutral-900/50 flex flex-col"
              >
                {/* Image Container */}
                <div className="relative aspect-video overflow-hidden rounded-xl mb-4 border border-neutral-100 dark:border-neutral-800">
                  <Link href={p.link} target="_blank" className="block w-full h-full">
                    {/* Yahan image vs video tag handle kar sakte hain agar video format map kiya hai toh */}
                    {p.image.endsWith('.mp4') ? (
                       <LazyVideo src={p.image} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    ) : (
                      <img loading="lazy" decoding="async" 
                        src={p.thumbnail || p.image} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                        alt={p.title + " - Webkik Services"} 
                      />
                    )}
                    
                    <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="bg-white dark:bg-neutral-900 p-3 rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        <ArrowUpRight className="w-5 h-5 text-[#E30A5C]" />
                      </div>
                      <span className="mt-2 text-white text-[10px] font-bold uppercase tracking-widest">
                        View Project
                      </span>
                    </div>
                  </Link>
                </div>

                {/* Project Info with Location */}
                <div className="space-y-2 flex-grow">
                  <h2 className="text-xl font-bold text-neutral-900 dark:text-white group-hover:text-[#E30A5C] transition-colors">
                    {p.title}
                  </h2>

                  {p.location && (
                    <div className="flex items-center gap-2 text-[12px] font-bold text-[#E30A5C] uppercase tracking-widest pb-3">
                      <MapPin size={12} />
                      {p.location}
                    </div>
                  )}
                  
                  <p className="text-sm text-neutral-500 line-clamp-2 leading-relaxed font-sans">
                    {p.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-neutral-500 italic">No projects found matching your criteria.</p>
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}