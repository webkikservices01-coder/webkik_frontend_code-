"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { StackCard, StackTab } from "./types";

type Props = {
  label?: string;
  title: string;
  subtitle: string;
  tabs?: StackTab[];
  cards?: StackCard[];
};

export default function StackCards({ label = "What We Build", title, subtitle, tabs, cards }: Props) {
  const [activeTab, setActiveTab] = useState(tabs?.[0]?.id);
  const activeCards = tabs ? tabs.find((t) => t.id === activeTab)?.cards ?? [] : cards ?? [];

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

        {tabs && (
          <div className="flex justify-center gap-2 mb-10 flex-wrap">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all ${
                  activeTab === tab.id
                    ? "bg-[#EA0B60] text-white shadow-lg"
                    : "bg-neutral-100 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-800"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {activeCards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="border-2 border-neutral-200 dark:border-neutral-800 rounded-xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-white dark:bg-neutral-950"
            >
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${card.iconBg ?? "bg-pink-50 dark:bg-pink-500/10"}`}>
                <card.icon className={`w-6 h-6 ${card.iconColor ?? "text-[#EA0B60]"}`} strokeWidth={1.75} />
              </div>
              <h3 className="font-bold text-neutral-900 dark:text-neutral-100 mb-2">{card.title}</h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-3">{card.description}</p>
              {card.tags && (
                <div className="flex flex-wrap gap-1.5">
                  {card.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-bold uppercase tracking-wide px-2 py-1 rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
