"use client";

import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import { ArrowRight } from "lucide-react";
import Link from "@/shims/next-link";

// Components & Data
import HeroNavbar from "../../components/HeroNavbar";
import Footer from "../../components/Footer";
import ContactSection from "../../components/contact-section";
import ReviewsSection from "@/components/ReviewSection";
import { blogsData } from "@/constants/blog-data";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function Blogs() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <main className="relative min-h-screen bg-white dark:bg-neutral-950 overflow-hidden font-sans text-neutral-900 dark:text-neutral-100">
      <HeroNavbar />

      {/* Grid Pattern Background */}
      <div className={`fixed inset-0 opacity-[0.04] ${isDark ? "opacity-[0.08]" : "opacity-[0.04]"} pointer-events-none z-0`}
        style={{
          backgroundImage: `linear-gradient(${isDark ? "#fff" : "#000"} 1px, transparent 1px), linear-gradient(90deg, ${isDark ? "#fff" : "#000"} 1px, transparent 1px)`,
          backgroundSize: "10px 10px",
        }}
      />

      <section className="relative pt-32 pb-20 px-4 md:px-8 max-w-7xl mx-auto z-10">
        <motion.div initial="hidden" animate="visible" variants={containerVariants} className="text-center mb-20">
          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-black">
            Our <span className="text-[#E30A5C]">Insights</span>
          </motion.h1>
          <motion.p variants={itemVariants} className="text-neutral-500 max-w-xl mx-auto mt-4 uppercase tracking-widest text-xs">
            Expert views on digital growth, innovative design trends, and strategic web solutions.
          </motion.p>
        </motion.div>

        {/* Blog Grid with Same Size & Reversed Order */}
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Logic: slice() copy banata hai aur reverse() sabse naye blog ko upar lata hai */}
          {blogsData.slice().reverse().map((blog) => (
            <Link href={`/blogs/${blog.id}`} key={blog.id} className="flex">
              <motion.div
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="group cursor-pointer bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200 dark:border-neutral-800 overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col w-full h-full"
              >
                {/* Image Section - Same Aspect Ratio for all */}
                <div className="relative aspect-video overflow-hidden">
                  <img loading="lazy" decoding="async" src={blog.image} alt={blog.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                
                <div className="p-6 flex flex-col flex-1">
                  <div className="mb-3">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#E30A5C]/10 text-[#E30A5C] border border-[#E30A5C]/20">{blog.category}</span>
                  </div>
                  
                  {/* Title - Fixed height layout for consistency */}
                  <h3 className="text-xl font-bold mb-3 group-hover:text-[#E30A5C] transition-colors line-clamp-2 min-h-[3.5rem]">
                    {blog.title}
                  </h3>
                  
                  {/* Excerpt - line-clamp to keep descriptions uniform */}
                  <p className="text-sm text-neutral-500 line-clamp-3 mb-6 font-sans flex-1">
                    {blog.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-neutral-100 dark:border-neutral-800 mt-auto">
                    <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-tighter">{blog.date}</span>
                    <div className="w-8 h-8 rounded-full bg-[#E30A5C] flex items-center justify-center text-white translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                      <ArrowRight size={16} />
                    </div>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </motion.div>
      </section>

      <div className="relative z-10 bg-neutral-50/50 dark:bg-neutral-900/20 py-10 border-y border-neutral-200 dark:border-neutral-800">
        <ReviewsSection />
      </div>

      <ContactSection />
      <Footer />
    </main>
  );
}