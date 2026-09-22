"use client";

import React, { useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion"; // UPDATED IMPORTS
import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";
import HeroNavbar from "@/components/HeroNavbar";
import Footer from "@/components/Footer";
import LogoCloud from "../../components/LogoComponent";
import { Linkedin, Coffee } from "lucide-react";
import Link from "@/shims/next-link";
import HighlightText from "@/components/HighlightText";
import { usePageH1 } from "@/seo/usePageH1";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stats = [
  { label: "Projects Delivered", value: "500+" },
  { label: "Global Clients", value: "250+" },
  { label: "Countries Served", value: "18+" },
  { label: "Years of Trust", value: "10+" },
  { label: "Expert Members", value: "10+" }, // Changed to string to handle leading zero logic if needed
];

// --- NEW: ANIMATED COUNTER COMPONENT ---
const AnimatedCounter = ({ value }: { value: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  // Animation tab start hogi jab element screen par dikhega
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: 3000 }); // 3 seconds duration

  useEffect(() => {
    if (isInView) {
      // String se number nikalna (e.g. "500+" -> 500)
      const numericValue = parseInt(value.replace(/[^0-9]/g, "")) || 0;
      motionValue.set(numericValue);
    }
  }, [isInView, value, motionValue]);

  useEffect(() => {
    // Value change hone par text update karna
    return springValue.on("change", (latest) => {
      if (ref.current) {
        const numericValue = parseInt(value.replace(/[^0-9]/g, "")) || 0;
        const suffix = value.replace(/[0-9]/g, ""); // "+" nikalna

        // Agar original value "06" thi, toh single digits ke aage '0' lagana
        let formattedNumber = Math.floor(latest).toString();
        if (value.startsWith("0") && numericValue < 10 && latest < 10) {
           formattedNumber = "0" + formattedNumber;
        }

        ref.current.textContent = formattedNumber + suffix;
      }
    });
  }, [springValue, value]);

  return <span ref={ref} />;
};

// YEH RAHA AAPKA DEFAULT ICON (Direct Link)
const DEFAULT_IMG = "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png";

const leaders = [
  {
    name: "Shubham Khurana",
    role: "CEO & FOUNDER",
    image: "/shu.jpeg",
    linkedin: "https://www.linkedin.com/company/webkik-services/posts/?feedView=all",
  },
  {
    name: "Harsh Gupta",
    role: "FULL STACK DEVELOPER",
    image: "/har.png", // image path
    linkedin: "#",
  },
  {
    name: "Gulshan Sagar",
    role: "SEO SPECIALIST",
    image: "/roh.png", // image path
    linkedin: "#",
  },
];

const teamMembers = [
  { name: "Ajay", role: "CMS DEVELOPER", image: DEFAULT_IMG, linkedin: "#" },
  { name: "Shiva Gupta", role: "FULL STACK DEVELOPER", image: DEFAULT_IMG, linkedin: "#" },
  { name: "Sujal Marcus", role: "Senior DESIGNER", image: DEFAULT_IMG, linkedin: "#" },
  { name: "Saloni", role: "SEO SPECIALIST", image: DEFAULT_IMG, linkedin: "#" }
];

export default function AboutPage() {
  const h1 = usePageH1();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <main className="min-h-screen bg-white dark:bg-neutral-950 font-sans selection:bg-[#E30A5C] selection:text-white">
      <HeroNavbar />

      <div
        className={`fixed inset-0 opacity-[0.04] ${
          isDark ? "opacity-[0.08]" : "opacity-[0.04]"
        } pointer-events-none z-[0]`}
        style={{
          backgroundImage: `linear-gradient(${
            isDark ? "#fff" : "#000"
          } 1px, transparent 1px), linear-gradient(90deg, ${
            isDark ? "#fff" : "#000"
          } 1px, transparent 1px)`,
          backgroundSize: "10px 10px",
          transition: "background-position 0.1s ease-out",
        }}
      />

      <div className="absolute inset-0 grid grid-cols-12 grid-rows-6 pointer-events-none z-[0]">
        <div className="col-start-3 row-span-full w-[1px] h-full bg-neutral-800 dark:bg-neutral-200 opacity-[0.1] hidden md:block"></div>
        <div className="col-start-11 row-span-full w-[1px] h-full bg-neutral-800 dark:bg-neutral-200 opacity-[0.1] hidden md:block"></div>
      </div>

      <section className="relative pt-32 pb-16 px-4 md:px-8 max-w-7xl mx-auto z-10 text-center">
        <motion.div initial="hidden" animate="visible" variants={fadeInUp}>
            <h1 className="text-4xl md:text-6xl font-black text-neutral-900 dark:text-white mb-6 tracking-tight">
              <HighlightText text={h1?.text ?? "About Webkik"} highlight={h1?.highlight} className="text-[#E30A5C]" />
            </h1>
            <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-300 max-w-3xl mx-auto leading-relaxed">
              Based in New Delhi, founded in 2015. We don't just invoice businesses; we build solid, long-term relationships.
            </p>
        </motion.div>
      </section>

      <section className="relative w-full h-[300px] md:h-[400px] bg-neutral-900 overflow-hidden mb-16">
         <img loading="lazy" decoding="async" src="/webkik-team.jpg" alt="Office Culture" className="w-full h-full object-cover opacity-60" />
         <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      </section>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
           <div>
              <h2 className="text-[#E30A5C] font-bold uppercase tracking-widest text-xs mb-2">Our Story</h2>
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white mb-6">Since 2015, Creating Inspiring Digital Experiences.</h2>
              <div className="space-y-4 text-sm md:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed text-justify">
                 <p>
                    WebKik started with a mission: to provide unique products while forming relationships. We have grown to provide a comprehensive range of Design, Development, and Marketing services.
                 </p>
                 <p>
                    In order to best serve our clients' needs, we continuously strive to maintain and upgrade our knowledge. We assist clients to expand, reduce costs, and minimize risk through mobile apps and search engine marketing.
                 </p>
                 <p className="font-bold text-neutral-900 dark:text-white">
                    Whatever the task, we’re ready to put our passion and experience to work for you.
                 </p>
              </div>
           </div>
           <div className="relative">
              <div className="absolute -top-4 -left-4 w-20 h-20 border-t-4 border-l-4 border-[#E30A5C] rounded-tl-3xl"></div>
              <img loading="lazy" decoding="async" src="/story-image.jpeg" alt="Our Journey" className="w-full rounded-2xl shadow-2xl transition-all duration-500" />
              <div className="absolute -bottom-4 -right-4 w-20 h-20 border-b-4 border-r-4 border-[#E30A5C] rounded-br-3xl"></div>
           </div>
        </div>
      </section>

      <section className="py-16 bg-neutral-100 dark:bg-neutral-900 relative my-16">
         <div className="max-w-5xl mx-auto px-4 text-center">
            <div className="mb-6 flex justify-center">
               <div className="p-4 bg-white dark:bg-neutral-800 rounded-full shadow-lg text-[#E30A5C]">
                  <Coffee size={32} />
               </div>
            </div>
            <h2 className="text-3xl font-black mb-4">The "Cup of Tea" Approach</h2>
            <p className="text-neutral-600 dark:text-neutral-300 text-base md:text-lg leading-relaxed mb-8">
               Every digital project we do begins with the exploration phase. This might range from getting to know you, your company, and your customers <strong>over a cup of tea</strong> to giving a complete performance evaluation. Spending time to learn allows us to understand what perfection looks like for you.
            </p>
            <Link
               // onClick={() => window.location.href = '/contact'}
               href={"/contact"}
               className="bg-[#E30A5C] hover:bg-[#c8094f] text-white rounded-full px-8 py-4 text-sm font-bold shadow-lg transition-transform hover:scale-105"
            >
               Start A Project
            </Link>
         </div>
      </section>

      <LogoCloud />

      <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto relative z-10">
         <div className="bg-[#E30A5C] rounded-3xl p-8 md:p-12 text-white shadow-2xl">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-center divide-x divide-white/20">
               {stats.map((stat, i) => (
                  <div key={i} className="px-2">
                     {/* --- UPDATED: USING ANIMATED COUNTER --- */}
                     <h3 className="text-3xl md:text-5xl font-black mb-2 flex justify-center">
                        <AnimatedCounter value={stat.value} />
                     </h3>
                     <p className="text-[10px] md:text-xs uppercase tracking-widest font-bold">{stat.label}</p>
                  </div>
               ))}
            </div>
         </div>
      </section>

      <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto relative z-10">

         {/* LEADERSHIP SECTION */}
         <div className="text-center mb-16" >
            <h4 className="text-[#E30A5C] font-bold uppercase tracking-widest text-xs mb-3">Visionaries</h4>
            <h2 className="text-3xl md:text-5xl font-black text-neutral-900 dark:text-white">Leadership</h2>
         </div>

<div className="flex flex-col items-center gap-16">

  {/* CEO */}
  <motion.div
    initial={{ opacity: 0, y: 80 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
    className="group"
  >
    <div className="relative overflow-hidden rounded-[2rem] w-[350px] h-[400px] mb-5 bg-neutral-200 dark:bg-neutral-800 border mx-auto">
      <img loading="lazy" decoding="async"
        src={leaders[0].image}
        alt={leaders[0].name}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
    </div>

    <div className="text-center">
      <h3 className="text-2xl font-bold">{leaders[0].name}</h3>
      <p className="text-sm font-bold text-[#E30A5C] uppercase tracking-widest">
        {leaders[0].role}
      </p>
    </div>
  </motion.div>

  {/* Animated Line */}
  <div className="relative w-full max-w-4xl h-24 flex justify-center">

    {/* Vertical Line */}
    <div className="absolute top-0 w-[2px] h-[50px] bg-[#E30A5C] overflow-hidden">
      <motion.div
        initial={{ y: "-100%" }}
        animate={{ y: "150%" }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute w-3 h-8 -left-[5px] rounded-full bg-white blur-[2px]"
      />
    </div>

    {/* Horizontal Line */}
    <div className="absolute top-[50px] w-[80%] h-[2px] bg-[#E30A5C] overflow-hidden">
      <motion.div
        initial={{ x: "-100%" }}
        animate={{ x: "350%" }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-1/2 -translate-y-1/2 w-20 h-2 rounded-full bg-white blur-[2px]"
      />
    </div>

    {/* Split Dots */}
    <div className="absolute top-[45px] left-[10%] w-4 h-4 rounded-full bg-[#E30A5C] animate-pulse" />

    <div className="absolute top-[45px] right-[10%] w-4 h-4 rounded-full bg-[#E30A5C] animate-pulse" />

    <div className="absolute top-[45px] left-1/2 -translate-x-1/2 w-5 h-5 rounded-full border-2 border-[#E30A5C] bg-white">
      <div className="absolute inset-1 rounded-full bg-[#E30A5C] animate-ping"></div>
    </div>

  </div>

  {/* Bottom Members */}
  <div className="grid md:grid-cols-2 gap-16">

    {leaders.slice(1).map((leader, index) => (
      <motion.div
        key={leader.name}
        initial={{
          opacity: 0,
          x: index === 0 ? -150 : 150,
        }}
        whileInView={{
          opacity: 1,
          x: 0,
        }}
        viewport={{ once: true }}
        transition={{
          duration: .8,
          delay: .5,
        }}
        className="group text-center"
      >

        <div className="relative overflow-hidden rounded-[2rem] w-[300px] h-[340px] mb-5 bg-neutral-200 dark:bg-neutral-800 mx-auto">
          <img loading="lazy" decoding="async"
            src={leader.image}
            alt={leader.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>

        <h3 className="text-xl font-bold">
          {leader.name}
        </h3>

        <p className="text-[#E30A5C] uppercase text-sm tracking-widest font-bold">
          {leader.role}
        </p>

      </motion.div>
    ))}

  </div>

</div>

         {/* CORE TEAM SECTION */}
         {/* <div className="text-center mb-12" id="teams">
            <h4 className="text-[#E30A5C] font-bold uppercase tracking-widest text-xs mb-3">The Squad</h4>
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white">Core Team</h2>
         </div>

         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8  mx-auto">
            {teamMembers.map((member, i) => (
               <div key={i} className="group relative items-center">
                  <div className="relative overflow-hidden rounded-[2rem]  w-[300px] h-[350px]  mb-5 bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-800 mx-auto">
                     <img loading="lazy" decoding="async" 
                        src={member.image} 
                        alt={member.name} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-100" 
                     />
                  </div>
                  <div className="text-center">
                     <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-1">{member.name}</h3>
                     <p className="text-[10px] font-bold text-[#E30A5C] tracking-widest uppercase">{member.role}</p>
                  </div>
               </div>
            ))}
         </div> */}
      </section>

      <Footer />
    </main>
  );
}