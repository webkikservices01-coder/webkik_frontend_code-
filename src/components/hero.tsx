"use client";

import Link from "@/shims/next-link";
import { Button } from "@/components/ui/button";
import { motion } from "motion/react";
import LogoCloud from "./LogoComponent";
import { LavaLamp } from "./LavaLamp";
import HeroNavbar from "./HeroNavbar";

export default function HeroSection() {
  return (
    // CHANGE 1: Added 'font-mono' to the section to apply Geist Mono font
    <section className="relative min-h-screen w-full overflow-hidden pt-0 font-mono">
      <HeroNavbar />

      <div className="relative flex flex-col items-center justify-center min-h-[70vh] pt-32 md:pt-44 px-4">
        {/* Grid Lines */}
        <div className="absolute inset-0 grid grid-cols-12 grid-rows-6 pointer-events-none -z-10">
          <div className="col-span-full row-start-2 h-[1px] w-full bg-neutral-800 dark:bg-neutral-200 opacity-30 hidden md:block"></div>
          <div className="col-span-full row-start-6 h-[1px] w-full bg-neutral-800 dark:bg-neutral-200 opacity-30 hidden md:block"></div>
        </div>

        <div className="absolute inset-0 -z-10 overflow-hidden">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.2, scale: 1 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="absolute inset-0 pointer-events-none mix-blend-mode-screen"
          >
            <LavaLamp />
          </motion.div>

          {/* CHANGE 2: Updated Background Blob Color to #EA0B60 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-20"
            style={{
              background:
                "radial-gradient(ellipse 60% 40% at 75% 40%, #EA0B60 0%, transparent 80%)",
              opacity: 0.15,
              mixBlendMode: "screen",
            }}
          />
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 0.7, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="absolute top-4 left-8 pointer-events-none hidden md:block"
          ></motion.div>
          
          <motion.div
            initial={{ opacity: 0, rotate: 0, scale: 0.8 }}
            animate={{ opacity: 0.05, rotate: -15, scale: 1 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="absolute -left-[25vw] top-[20vh] w-[50vw] h-[50vw] border-t-2 border-l-2 opacity-30 border-neutral-300/50 dark:border-neutral-700/50"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.1, scale: 1 }}
            transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
            className="absolute right-[10vw] bottom-[10vh] w-[30vw] h-[30vw] rounded-full border border-neutral-400 dark:border-neutral-600 opacity-20"
          />
          
          <motion.div
            initial={{ opacity: 0, rotate: 90, x: 50 }}
            animate={{ opacity: 0.07, rotate: 90, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="absolute right-[100px] top-0 -translate-y-1/2 select-none pointer-events-none hidden md:block"
          >
            <span className="text-[120px] md:text-[180px] font-bold tracking-tight opacity-50 text-neutral-900 dark:text-neutral-100">
              /H
            </span>
          </motion.div>
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-center text-4xl md:text-6xl lg:text-7xl font-bold text-neutral-900 dark:text-neutral-100 max-w-5xl mx-auto mb-6"
        >
          We Create{" "}
          {/* CHANGE 3: Updated Gradient to start with Theme Color */}
          <span className="bg-gradient-to-r from-[#EA0B60] via-purple-600 to-blue-600 bg-clip-text text-transparent">
            Digital Experiences
          </span>{" "}
          That Matter
        </motion.h1>

        {/* --- UPDATED TEXT SECTION --- */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="text-center text-lg md:text-2xl text-neutral-600 dark:text-neutral-300 max-w-3xl mx-auto mb-6 leading-relaxed"
        >
          Accelerate your growth with pixel-perfect <span className="font-bold text-neutral-900 dark:text-white"><Link href="/ui-ux-design">Design</Link></span>, 
          cutting-edge <span className="cursor-pointer font-bold text-neutral-900 dark:text-white"><Link href="/web-development">Development</Link></span>, 
          and data-driven <span className="font-bold text-neutral-900 dark:text-white"><Link href="/seo">Marketing</Link></span> strategies.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-6"
        >
          {/* CHANGE 4: Updated Button Color */}
          <Button asChild size="lg" className="bg-[#EA0B60] hover:bg-[#C90952] text-white border-none">
            <Link href="/about-us">About Us</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="#projects">Projects</Link>
          </Button>
        </motion.div>
      </div>
      <div>
        <LogoCloud />
      </div>
    </section>
  );
}