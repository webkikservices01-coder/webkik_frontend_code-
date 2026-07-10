"use client";

import Link from "@/shims/next-link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import type { ServiceCTA } from "./types";
import type { LucideIcon } from "lucide-react";

type Props = {
  label: string;
  heading: string;
  highlight?: string;
  subheading: string;
  ctas: ServiceCTA[];
  icon: LucideIcon;
};

export default function ServiceHero({ label, heading, highlight, subheading, ctas, icon: Icon }: Props) {
  const parts = highlight && heading.includes(highlight) ? heading.split(highlight) : null;

  return (
    <section className="relative overflow-hidden pt-32 md:pt-40 pb-16 md:pb-20 px-4 md:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 80% 20%, #EA0B60 0%, transparent 70%)",
          opacity: 0.12,
        }}
      />
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-xs md:text-sm font-bold uppercase tracking-widest text-[#EA0B60] mb-4">
            {label}
          </span>
          <h1 className="text-3xl md:text-5xl font-bold leading-tight text-neutral-900 dark:text-neutral-100 mb-5">
            {parts ? (
              <>
                {parts[0]}
                <span className="bg-gradient-to-r from-[#EA0B60] via-purple-600 to-blue-600 bg-clip-text text-transparent">
                  {highlight}
                </span>
                {parts[1]}
              </>
            ) : (
              heading
            )}
          </h1>
          <p className="text-base md:text-lg text-neutral-600 dark:text-neutral-400 max-w-xl mb-8">
            {subheading}
          </p>
          <div className="flex flex-wrap gap-3">
            {ctas.map((cta) => (
              <Button
                key={cta.label}
                asChild
                size="lg"
                className={
                  cta.variant === "outline"
                    ? "bg-[#EA0B60] hover:bg-[#c8094f] text-white rounded-full px-6"
                    : "bg-[#EA0B60] hover:bg-[#c8094f] text-white rounded-full px-6"
                }
              >
                <Link href={cta.href}>{cta.label}</Link>
              </Button>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="hidden md:flex items-center justify-center"
        >
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-br from-[#EA0B60] via-purple-600 to-blue-600 flex items-center justify-center shadow-2xl">
            <div className="absolute inset-3 rounded-full bg-white/10 backdrop-blur-sm" />
            <Icon className="text-white w-24 h-24 md:w-28 md:h-28 relative z-10" strokeWidth={1.5} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
