"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Gavel, Scale, Clock } from "lucide-react";
import Link from "@/shims/next-link";
import HeroNavbar from "@/components/HeroNavbar";
import Footer from "@/components/Footer";

export default function TermsConditions() {
  return (
    <main className="min-h-screen bg-white dark:bg-black font-sans relative overflow-hidden">
      {/* Background Grid */}
      <div className="fixed inset-0 opacity-[0.03] pointer-events-none z-0"
        style={{ backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`, backgroundSize: "30px 30px" }} />

      <HeroNavbar />

      <section className="relative pt-32 pb-20 px-6 md:px-12 z-10">
        <div className="max-w-4xl mx-auto">
          
          <Link href="/services" className="flex items-center gap-2 text-neutral-500 hover:text-[#E40B53] transition-colors mb-12 text-[10px] font-black uppercase tracking-widest">
            <ArrowLeft size={14} /> Back to Services
          </Link>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-16"
          >
            <div className="flex items-center gap-3 text-[#E40B53] mb-4">
                <Gavel size={24} />
                <span className="text-xs font-black uppercase tracking-[0.3em]">Legal Framework</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-neutral-900 dark:text-white mb-6 tracking-tighter">
              Terms of <br/> <span className="text-neutral-400">Service.</span>
            </h1>
            <p className="text-neutral-500 text-sm font-medium italic">Effective Date: December 2025</p>
          </motion.div>

          {/* Terms Content */}
          <div className="space-y-12 text-neutral-600 dark:text-neutral-400 leading-relaxed">
            
            <section className="space-y-4">
              <h2 className="text-xl font-black text-neutral-900 dark:text-white flex items-center gap-3 border-b border-neutral-100 dark:border-neutral-800 pb-2">
                <span className="text-[#E40B53]">01.</span> Services & Pricing
              </h2>
              <p className="text-sm">
                Webkik par dikhayi gayi sabhi services ki prices fixed hain. Kisi bhi service ko buy karne ke baad, hum wahi deliverables provide karenge jo checkout page par list kiye gaye the. 
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-black text-neutral-900 dark:text-white flex items-center gap-3 border-b border-neutral-100 dark:border-neutral-800 pb-2">
                <span className="text-[#E40B53]">02.</span> Project Timeline
              </h2>
              <p className="text-sm">
                Har service ka ek specific time period hota hai. Hum koshish karte hain ki project on-time deliver ho, lekin complex revisions ki wajah se thoda delay ho sakta hai, jiski jankari aapko pehle de di jayegi.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-black text-neutral-900 dark:text-white flex items-center gap-3 border-b border-neutral-100 dark:border-neutral-800 pb-2">
                <span className="text-[#E40B53]">03.</span> Intellectual Property
              </h2>
              <p className="text-sm">
                Full payment hone ke baad, final design ya code ke rights client ke paas hote hain. Webkik unhe apne portfolio mein dikhane ka haq rakhta hai, jab tak client mana na kare.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-xl font-black text-neutral-900 dark:text-white flex items-center gap-3 border-b border-neutral-100 dark:border-neutral-800 pb-2">
                <span className="text-[#E40B53]">04.</span> Refunds
              </h2>
              <p className="text-sm">
                Digital services hone ki wajah se, kaam shuru hone ke baad koi refund nahi diya jayega. Haan, agar Webkik kaam shuru karne se pehle mana karta hai, toh 100% refund diya jayega.
              </p>
            </section>

          </div>

          <div className="mt-20 p-8 rounded-[2rem] bg-pink-50 dark:bg-neutral-900 border border-[#E40B53]/20">
             <div className="flex items-center gap-3 mb-4">
                <Scale className="text-[#E40B53]" size={20} />
                <h4 className="font-bold dark:text-white">Aapka Bharosa Hamari Priority Hai</h4>
             </div>
             <p className="text-xs text-neutral-600 dark:text-neutral-400">Hum transparent kaam mein believe karte hain. Agar aapko koi bhi point samajh na aaye, toh please payment se pehle support team se baat karein.</p>
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}
