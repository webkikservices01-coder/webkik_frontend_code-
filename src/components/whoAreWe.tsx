"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code, Palette, Target, Trophy, Bot, LineChart, Megaphone, ChevronRight } from "lucide-react";
import Link from "@/shims/next-link";
import Image from "@/shims/next-image";

export default function WhoWeAre() {
  const CheckIcon = ({ className = "" }) => (
    <svg className={`w-4 h-4 flex-shrink-0 ${className}`} fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
    </svg>
  );

  return (
    <section className="relative px-4 md:px-8 overflow-hidden bg-transparent font-sans" id="contact-home">
      {/* Background Grids & Blobs */}
      <div className="absolute inset-0 grid grid-cols-12 pointer-events-none -z-10 opacity-20">
        <div className="col-span-full border-b border-neutral-800 dark:border-neutral-200 mt-[20%]"></div>
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 opacity-10"
        style={{ background: "radial-gradient(ellipse 80% 50% at 50% 30%, #E30A5C 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto">
        {/* TOP SECTION: Text + Image Row */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start mb-10 md:mb-6">
          {/* LEFT: Who We Are Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-[60%] order-2 md:order-1"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6 tracking-tighter text-balance flex items-center justify-center md:justify-start">
              <span className="bg-gradient-to-r from-neutral-900 via-[#E30A5C] to-purple-600 bg-clip-text text-transparent dark:from-neutral-100 dark:via-[#E30A5C] dark:to-purple-400">
                Who We Are
              </span>
            </h2>
            <div className="space-y-4 md:space-y-6">
              <p className="text-base sm:text-lg md:text-xl text-neutral-700 dark:text-neutral-200 leading-relaxed text-center md:text-left">
                <span className="font-semibold bg-gradient-to-r from-[#E30A5C] to-purple-600 bg-clip-text text-transparent">
                  Webkik Services
                </span>{" "}
                is a New Delhi-based digital agency, founded in 2015. For over a decade, we've been helping startups and businesses build a strong online presence through customized digital solutions — combining creativity, technology, and data to deliver impactful experiences that drive real growth.
              </p>
            </div>
          </motion.div>

          {/* RIGHT: Team Image */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:w-[40%] w-full relative group order-1 md:order-2 mb-6 md:mb-0 lg:ml-auto lg:pl-6"
          >
            <div className="absolute -inset-2 bg-gradient-to-r from-[#E30A5C] to-purple-600 rounded-[20px] blur opacity-10 group-hover:opacity-20 transition duration-1000"></div>
            <div className="relative w-full aspect-[4/3] sm:aspect-[5/4] lg:aspect-[4/3] rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-100">
 <Image
  src="/home/webkik-team.webp"
  alt="Webkik Team"
  fill
  className="object-cover object-left transition-transform duration-700 ease-in-out group-hover:scale-105"
  sizes="(max-width: 768px) 100vw, 40vw"
  priority
/>
            </div>
          </motion.div>
        </div>
      </div>

      {/* GRADIENT BANNER: sits between "Who We Are" and "What We Do" */}
      <div className="w-[100vw] relative left-[50%] -translate-x-[50%] py-4 md:py-6 overflow-hidden bg-gradient-to-r from-[#E30A5C] to-[#8E24AA]">

        {/* Flipped Angled Cutout */}
        <div
          className="absolute top-0 right-0 h-8 md:h-16 w-[85%] md:w-[60%] bg-white dark:bg-neutral-950 z-0"
          style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 12% 100%)' }}
        ></div>

        <div className="max-w-[1300px] mx-auto px-6 lg:px-8 py-4 md:py-5 lg:py-6 relative z-10 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6 lg:gap-8">

          {/* Left Content: Text and Buttons */}
          <div className="flex-shrink-0 text-white w-full lg:w-auto z-10 text-center lg:text-left mt-2 md:mt-0">
            <h2 className="text-xl md:text-2xl lg:text-3xl font-bold mb-1 tracking-tight">
              Build Digital Solutions
            </h2>
            <h2 className="text-xl md:text-2xl lg:text-3xl font-bold mb-4 tracking-tight">
              That Drive Real Growth
            </h2>

            {/* Buttons */}
            <div className="flex flex-col items-center lg:flex-row lg:justify-start gap-4">
              <Link href="#services" className="w-full lg:w-auto text-center bg-gradient-to-r from-[#E30A5C] to-purple-600 border border-white text-white hover:opacity-90 font-bold py-2.5 px-6 rounded transition-all text-sm uppercase tracking-wide font-sans">
                Our Services
              </Link>
              <Link href="/projects" className="w-full lg:w-auto justify-center bg-gradient-to-r from-[#E30A5C] to-purple-600 border border-white text-white hover:opacity-90 font-bold py-2.5 px-6 rounded transition-all text-sm uppercase tracking-wide font-sans flex items-center gap-2">
                Our Portfolio <ChevronRight size={16} />
              </Link>
            </div>
          </div>

          {/* Right Content: Feature List */}
          <div className="w-full flex flex-col items-center justify-center lg:flex-row lg:justify-end gap-6 lg:gap-x-4 lg:gap-y-6 text-white pb-1 lg:pb-2 z-10 pt-4 lg:pt-0">

            <div className="flex items-center justify-center gap-2 text-center">
              <Trophy className="w-6 h-6 md:w-7 md:h-7 shrink-0" />
              <div className="text-xs md:text-sm font-medium leading-snug tracking-wide text-center">
                Pixel-Perfect<br className="hidden md:block" />Designs
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 text-center">
              <Bot className="w-6 h-6 md:w-7 md:h-7 shrink-0" />
              <div className="text-xs md:text-sm font-medium leading-snug tracking-wide text-center">
                AI-Powered<br className="hidden md:block" />Solutions
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 text-center">
              <LineChart className="w-6 h-6 md:w-7 md:h-7 shrink-0" />
              <div className="text-xs md:text-sm font-medium leading-snug tracking-wide text-center">
                High-Performance<br className="hidden md:block" />Web Apps
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 text-center">
              <Megaphone className="w-6 h-6 md:w-7 md:h-7 shrink-0" />
              <div className="text-xs md:text-sm font-medium leading-snug tracking-wide text-center">
                Result Driven<br className="hidden md:block" />Marketing
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* MIDDLE SECTION: What We Do (Services Grid) */}
      <div id="services" className="max-w-7xl mx-auto px-0 md:px-4 py-8 md:py-16 text-center">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-2 flex items-center justify-center"
        >
          <span className="text-base md:text-lg font-semibold text-neutral-500 dark:text-neutral-400 tracking-wide">
            What We Do
          </span>
        </motion.h2>
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 md:mb-12 flex items-center justify-center"
        >
          <span className="text-3xl md:text-5xl font-bold text-center text-[#E30A5C] tracking-tight">
            Expertise
          </span>
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8 text-left">
          {/* Card 1: Design */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="group relative p-6 md:p-8 bg-white/50 dark:bg-neutral-900/50 rounded-2xl border-2 border-neutral-100 dark:border-neutral-800 transition-all duration-500 ease-out hover:border-[#E30A5C] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:scale-[1.02] hover:-translate-y-1 overflow-hidden"
          >
            <div className="p-3 bg-gradient-to-r from-[#E30A5C] to-purple-600 rounded-xl shadow-lg w-12 h-12 mb-4 md:mb-6 flex items-center justify-center shadow-purple-500/20 group-hover:scale-110 transition-transform duration-500 ease-out">
              <Palette className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4">Design</h3>
            <p className="text-sm md:text-base text-neutral-600 dark:text-neutral-400 mb-6">We create intuitive experiences through UI/UX and branding.</p>
            <div className="space-y-2">
              <Link href="/ui-ux-design" className="block">
                <div className="flex items-center gap-2 text-sm md:text-base text-gray-600 dark:text-gray-300 transition-colors duration-300 group-hover:text-black dark:group-hover:text-white cursor-pointer">
                  <CheckIcon className="text-[#E30A5C]" /> UI/UX Design
                </div>
              </Link>
              <Link href="/branding" className="block mt-2">
                <div className="flex items-center gap-2 text-sm md:text-base text-gray-600 dark:text-gray-300 transition-colors duration-300 group-hover:text-black dark:group-hover:text-white cursor-pointer">
                  <CheckIcon className="text-[#E30A5C]" /> Branding
                </div>
              </Link>
            </div>
          </motion.div>

          {/* Card 2: Development */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="group relative p-6 md:p-8 bg-white/50 dark:bg-neutral-900/50 rounded-2xl border-2 border-neutral-100 dark:border-neutral-800 transition-all duration-500 ease-out hover:border-[#E30A5C] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:scale-[1.02] hover:-translate-y-1 overflow-hidden"
          >
            <div className="p-3 bg-gradient-to-r from-[#E30A5C] to-purple-600 rounded-xl shadow-lg w-12 h-12 mb-4 md:mb-6 flex items-center justify-center shadow-purple-500/20 group-hover:scale-110 transition-transform duration-500 ease-out">
              <Code className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4">Development</h3>
            <p className="text-sm md:text-base text-neutral-600 dark:text-neutral-400 mb-6">High-performance scalable websites and mobile apps.</p>
            <div className="space-y-2">
              <Link href="/web-development" className="block">
                <div className="flex items-center gap-2 text-sm md:text-base text-gray-600 dark:text-gray-300 transition-colors duration-300 group-hover:text-black dark:group-hover:text-white cursor-pointer">
                  <CheckIcon className="text-[#E30A5C]" /> Web Development
                </div>
              </Link>
              <Link href="/mobile-app-development" className="block mt-2">
                <div className="flex items-center gap-2 text-sm md:text-base text-gray-600 dark:text-gray-300 transition-colors duration-300 group-hover:text-black dark:group-hover:text-white cursor-pointer">
                  <CheckIcon className="text-[#E30A5C]" /> Mobile Apps Development
                </div>
              </Link>
            </div>
          </motion.div>

          {/* Card 3: Marketing */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="group relative p-6 md:p-8 bg-white/50 dark:bg-neutral-900/50 rounded-2xl border-2 border-neutral-100 dark:border-neutral-800 transition-all duration-500 ease-out hover:border-[#E30A5C] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:scale-[1.02] hover:-translate-y-1 overflow-hidden"
          >
            <div className="p-3 bg-gradient-to-r from-[#E30A5C] to-purple-600 rounded-xl shadow-lg w-12 h-12 mb-4 md:mb-6 flex items-center justify-center shadow-purple-500/20 group-hover:scale-110 transition-transform duration-500 ease-out">
              <Target className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4">Marketing</h3>
            <p className="text-sm md:text-base text-neutral-600 dark:text-neutral-400 mb-6">Data-driven strategies to boost your ROI and visibility.</p>
            <div className="space-y-2">
              <Link href="/seo" className="block">
                <div className="flex items-center gap-2 text-sm md:text-base text-gray-600 dark:text-gray-300 transition-colors duration-300 group-hover:text-black dark:group-hover:text-white cursor-pointer">
                  <CheckIcon className="text-[#E30A5C]" /> Search Engine Optimization
                </div>
              </Link>
              <Link href="/performance-marketing" className="block mt-2">
                <div className="flex items-center gap-2 text-sm md:text-base text-gray-600 dark:text-gray-300 transition-colors duration-300 group-hover:text-black dark:group-hover:text-white cursor-pointer">
                  <CheckIcon className="text-[#E30A5C]" /> Performance Marketing
                </div>
              </Link>
              <Link href="/social-media-marketing" className="block mt-2">
                <div className="flex items-center gap-2 text-sm md:text-base text-gray-600 dark:text-gray-300 transition-colors duration-300 group-hover:text-black dark:group-hover:text-white cursor-pointer">
                  <CheckIcon className="text-[#E30A5C]" /> Social Media Marketing
                </div>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
