"use client";

import { motion } from "framer-motion";
import type { WorkflowStep } from "./types";

const BADGE_COLORS = [
  "bg-purple-100 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400",
  "bg-orange-100 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400",
  "bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
  "bg-pink-100 text-pink-600 dark:bg-pink-500/10 dark:text-pink-400",
  "bg-green-100 text-green-600 dark:bg-green-500/10 dark:text-green-400",
  "bg-yellow-100 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-400",
];

type Props = {
  label?: string;
  title: string;
  subtitle?: string;
  steps: WorkflowStep[];
};

export default function WorkflowSteps({ label = "How We Work", title, subtitle, steps }: Props) {
  return (
    <section className="py-12 md:py-16 px-4 md:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-xs md:text-sm font-bold uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
            {label}
          </span>
          <h2 className="text-2xl md:text-4xl font-bold text-[#E30A5C] mt-2 mb-4">{title}</h2>
          {subtitle && <p className="text-neutral-600 dark:text-neutral-400">{subtitle}</p>}
        </div>

        <div className="divide-y divide-neutral-200 dark:divide-neutral-800">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="flex gap-5 py-6"
            >
              <div
                className={`shrink-0 w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm ${
                  BADGE_COLORS[i % BADGE_COLORS.length]
                }`}
              >
                {step.num}
              </div>
              <div>
                <h3 className="font-bold text-neutral-900 dark:text-neutral-100 mb-1">{step.title}</h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
