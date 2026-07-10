"use client";

import Link from "@/shims/next-link";
import Image from "@/shims/next-image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "./types";

type Props = {
  label?: string;
  title?: string;
  subtitle?: string;
  items: ProjectItem[];
  viewAllHref?: string;
};

export default function RecentProjects({
  label = "Portfolio",
  title = "Recent Projects",
  subtitle = "A selection of websites and digital products we've shipped for clients across India and beyond.",
  items,
  viewAllHref = "/projects",
}: Props) {
  return (
    <section className="py-12 md:py-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs md:text-sm font-bold uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
            {label}
          </span>
          <h2 className="text-2xl md:text-4xl font-bold text-[#EA0B60] mt-2 mb-4">{title}</h2>
          <p className="text-neutral-600 dark:text-neutral-400">{subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {items.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative w-full aspect-video bg-neutral-100 dark:bg-neutral-800 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className="p-5">
                <p className="text-xs font-bold uppercase tracking-wide text-[#EA0B60] mb-1">{project.category}</p>
                <h3 className="font-bold text-neutral-900 dark:text-neutral-100 mb-2">{project.title}</h3>
                {project.tags && (
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-bold uppercase tracking-wide px-2 py-1 rounded bg-gradient-to-r from-[#EA0B60] to-purple-600 text-white"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center">
          <Link
            href={viewAllHref}
            className="inline-flex items-center gap-2 bg-[#EA0B60] hover:bg-[#c8094f] text-white font-bold rounded-full px-6 py-3 transition-colors"
          >
            View All Projects <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
