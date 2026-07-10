"use client";

import React from "react";
import { motion } from "framer-motion";
import { useRouter } from "@/shims/next-navigation";
import { Calendar, ArrowLeft } from "lucide-react";

export default function BlogDetailClient({ blog }: { blog: any }) {
  const router = useRouter();

  return (
    <article className="relative pt-32 pb-20 px-4 md:px-8 max-w-4xl mx-auto z-10">
      {/* Back Navigation */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-[#EA0B60] font-bold text-sm mb-12 hover:gap-3 transition-all group"
      >
        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> Back to Insights
      </button>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        {/* Banner */}
        <div className="relative h-[250px] md:h-[450px] w-full mb-12 rounded-[2.5rem] overflow-hidden shadow-2xl">
          <img src={blog.image} className="w-full h-full object-cover" alt={blog.title} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        </div>

        {/* Meta & Title */}
        <div className="flex items-center gap-4 mb-6">
          <span className="px-3 py-1 rounded-md bg-[#EA0B60]/10 text-[#EA0B60] text-[10px] font-bold uppercase border border-[#EA0B60]/20">
            {blog.category}
          </span>
          <span className="text-neutral-500 text-xs flex items-center gap-1.5 font-bold">
            <Calendar size={14} /> {blog.date}
          </span>
        </div>

        <h1 className="text-3xl md:text-6xl font-black mb-10 leading-[1.1] tracking-tighter text-neutral-900 dark:text-white">
          {blog.title}
        </h1>

        {/* WebKik Team / Founder Info */}
        <div className="flex items-center gap-4 mb-16 py-8 border-y border-neutral-100 dark:border-neutral-800">
          <div className="w-14 h-14 rounded-full bg-[#EA0B60] flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-[#EA0B60]/30">
            <img src="/favicon.ico" alt="webkik services" />
          </div>
          <div>
            <p className="font-bold text-base text-neutral-900 dark:text-white">{blog.author}</p>
            <p className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold">Webkik Services • Expert Agency</p>
          </div>
        </div>

        {/* Structured Content Rendering */}
        <div className="space-y-10 text-neutral-600 dark:text-neutral-400 text-lg leading-relaxed font-sans pb-20">
  {blog.contentSection && blog.contentSection.map((item: any, index: number) => (
    <div key={index} className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      {item.type === "heading" ? (
        <h3 className="text-2xl md:text-3xl font-bold text-neutral-900 dark:text-white mt-16 mb-6 flex items-center gap-3">
          <span className="w-1.5 h-8 bg-[#EA0B60] rounded-full"></span>
          {item.text}
        </h3>
      ) : (
        <p 
          className="mb-6 leading-relaxed text-neutral-700 dark:text-neutral-400"
          // यहाँ बदलाव किया गया है:
          dangerouslySetInnerHTML={{ __html: item.text }}
        />
      )}
    </div>
  ))}
</div>
      </motion.div>
    </article>
  );
}