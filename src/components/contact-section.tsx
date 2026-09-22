"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ArrowUpRight, AtSign, Loader2, Send, MapPin, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import React, { useEffect, useRef, useState } from "react";

export default function ContactSection() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  // State variables
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      // API call to your Node.js backend
      const response = await fetch('https://webkik-backend-website.vercel.app/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          company,
          message
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitStatus("success");
        // Reset all fields
        setName("");
        setEmail("");
        setPhone("");
        setCompany("");
        setMessage("");
      } else {
        setErrorMessage(data.message || "Something went wrong. Please try again later.");
        setSubmitStatus("error");
      }
    } catch (error) {
      console.error("API send error:", error);
      setErrorMessage("Server connection failed. Please try again later.");
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);

      setTimeout(() => {
        setSubmitStatus("idle");
        setErrorMessage(null);
      }, 5000);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden font-sans bg-transparent py-12 lg:py-16" // Added mobile vertical padding
      ref={sectionRef}
    >
      {/* Subtle Background Grids */}
      <div className="absolute inset-0 grid grid-cols-12 grid-rows-6 pointer-events-none -z-10">
        <div className="col-span-full row-start-3 h-[1px] w-full bg-neutral-800 dark:bg-neutral-200 opacity-10 hidden md:block"></div>
      </div>

      <div className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: isInView ? (isDark ? 0.3 : 0.5) : 0, x: isInView ? 0 : -50 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="absolute top-10 left-8 pointer-events-none hidden md:block"
        >
          <span className="text-[10rem] font-bold tracking-tighter select-none text-neutral-100 dark:text-neutral-800/50">
            05
          </span>
        </motion.div>
      </div>

      {/* Standardized Width Wrapper */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header Section */}
        <div className="mb-10 lg:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-center md:text-left"
          >
            <h2 className="text-3xl lg:text-5xl font-bold text-[#E30A5C] mb-3 lg:mb-4 tracking-tight">
              Let's Work Together
            </h2>
            <p className="text-sm lg:text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto md:mx-0 leading-relaxed">
              Have a project in mind or want to explore potential collaborations? Drop us a message and our team will get back to you shortly.
            </p>
          </motion.div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">

          {/* Left Form Panel */}
          <motion.div
            className="lg:col-span-7 relative order-2 lg:order-1"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-white dark:bg-neutral-900 rounded-3xl p-5 sm:p-6 lg:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:shadow-none border border-neutral-200 dark:border-neutral-800 relative overflow-hidden transition-all duration-300 hover:shadow-xl">
              <form onSubmit={handleSubmit} className="space-y-5 lg:space-y-6 relative z-10">

                {/* Row 1: Name and Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6">
                  <div className="space-y-2 group">
                    <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider text-neutral-500 group-focus-within:text-[#E30A5C] transition-colors">
                      Name <span className="text-[#E30A5C]">*</span>
                    </label>
                    <Input
                      id="name"
                      placeholder="Your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-950 focus-visible:ring-[#E30A5C] focus-visible:border-[#E30A5C] rounded-xl h-11 lg:h-12"
                    />
                  </div>
                  <div className="space-y-2 group">
                    <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-neutral-500 group-focus-within:text-[#E30A5C] transition-colors">
                      Email <span className="text-[#E30A5C]">*</span>
                    </label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="Your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-950 focus-visible:ring-[#E30A5C] focus-visible:border-[#E30A5C] rounded-xl h-11 lg:h-12"
                    />
                  </div>
                </div>

                {/* Row 2: Phone and Company */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6">
                  <div className="space-y-2 group">
                    <label htmlFor="phone" className="text-xs font-semibold uppercase tracking-wider text-neutral-500 group-focus-within:text-[#E30A5C] transition-colors">
                      Phone Number
                    </label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+91 98*** ***80"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-950 focus-visible:ring-[#E30A5C] focus-visible:border-[#E30A5C] rounded-xl h-11 lg:h-12"
                    />
                  </div>
                  <div className="space-y-2 group">
                    <label htmlFor="company" className="text-xs font-semibold uppercase tracking-wider text-neutral-500 group-focus-within:text-[#E30A5C] transition-colors">
                      Company
                    </label>
                    <Input
                      id="company"
                      placeholder="Your company name"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-950 focus-visible:ring-[#E30A5C] focus-visible:border-[#E30A5C] rounded-xl h-11 lg:h-12"
                    />
                  </div>
                </div>

                <div className="space-y-2 group">
                  <label htmlFor="message" className="text-xs font-semibold uppercase tracking-wider text-neutral-500 group-focus-within:text-[#E30A5C] transition-colors">
                    Message <span className="text-[#E30A5C]">*</span>
                  </label>
                  <Textarea
                    id="message"
                    placeholder="Tell us about your project..."
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    className="border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-950 focus-visible:ring-[#E30A5C] focus-visible:border-[#E30A5C] rounded-xl resize-none p-3 lg:p-4"
                  />
                </div>

                <div className="pt-1 lg:pt-2">
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full lg:w-auto h-11 lg:h-12 px-6 lg:px-8 relative overflow-hidden transition-all duration-300 bg-[#E30A5C] hover:bg-[#c20950] text-white font-bold rounded-xl shadow-lg hover:shadow-[#E30A5C]/25"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2 text-sm lg:text-base">
                      {isSubmitting ? (
                        <>
                          <Loader2 size={18} className="animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <Send size={18} />
                          <span>Send Message</span>
                        </>
                      )}
                    </span>
                  </Button>

                  {/* Status Messages */}
                  {submitStatus === "success" && (
                    <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="mt-4 p-3 bg-green-50 dark:bg-green-500/10 border border-green-200 dark:border-green-500/20 text-green-600 dark:text-green-400 text-sm font-medium rounded-lg text-center">
                      Message sent successfully! We'll get back to you soon.
                    </motion.div>
                  )}
                  {submitStatus === "error" && (
                    <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="mt-4 p-3 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-red-600 dark:text-red-400 text-sm font-medium rounded-lg text-center">
                      {errorMessage ?? "Something went wrong. Please try again."}
                    </motion.div>
                  )}
                </div>
              </form>
            </div>
          </motion.div>

          {/* Right Info Panel (Premium Gradient Card) */}
          <motion.div
            className="lg:col-span-5 relative order-1 lg:order-2"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 30 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="h-full bg-gradient-to-br from-[#E30A5C] to-[#8E24AA] rounded-3xl p-6 lg:p-10 text-white shadow-xl relative overflow-hidden flex flex-col justify-between group">
              {/* Decorative blobs inside card */}
              <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 lg:w-64 lg:h-64 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all duration-700"></div>
              <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-40 h-40 lg:w-48 lg:h-48 bg-black/10 rounded-full blur-2xl"></div>

              <div className="relative z-10">
                <h3 className="text-2xl lg:text-3xl font-bold tracking-tight mb-6 lg:mb-8">
                  Contact Info
                </h3>

                <div className="space-y-6 lg:space-y-8 mb-8 lg:mb-12">
                  <div className="flex items-start gap-3 lg:gap-4">
                    <div className="p-2.5 lg:p-3 bg-white/10 rounded-xl shrink-0">
                      <AtSign size={20} className="lg:w-6 lg:h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-xs lg:text-sm uppercase tracking-wider text-white/70 mb-1 font-semibold">Email</div>
                      <a href="mailto:hello@webkik.co.in" className="group/link flex items-center gap-1 text-base lg:text-lg font-medium hover:text-white/80 transition-colors">
                        hello@webkik.co.in
                        <ArrowUpRight size={16} className="lg:w-[18px] lg:h-[18px] transform transition-transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 lg:gap-4">
                    <div className="p-2.5 lg:p-3 bg-white/10 rounded-xl shrink-0">
                      <MapPin size={20} className="lg:w-6 lg:h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-xs lg:text-sm uppercase tracking-wider text-white/70 mb-1 font-semibold">Location</div>
                      <div className="text-base lg:text-lg font-medium">New Delhi, India</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 lg:gap-4">
                    <div className="p-2.5 lg:p-3 bg-white/10 rounded-xl shrink-0">
                      <Clock size={20} className="lg:w-6 lg:h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-xs lg:text-sm uppercase tracking-wider text-white/70 mb-1 font-semibold">Availability</div>
                      <div className="inline-flex items-center text-base lg:text-lg font-medium">
                        <span className="relative flex h-2.5 w-2.5 lg:h-3 lg:w-3 mr-2 lg:mr-3">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-300 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2.5 w-2.5 lg:h-3 lg:w-3 bg-green-400"></span>
                        </span>
                        Accepting New Projects
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative z-10 mt-auto pt-6 lg:pt-8 border-t border-white/20">
                <div className="text-xs lg:text-sm uppercase tracking-wider text-white/70 mb-2 font-semibold">
                  Response Time
                </div>
                <div className="text-sm lg:text-base text-white/90 leading-relaxed">
                  We usually respond to inquiries within <span className="font-bold">24-48 hours</span>. For urgent matters, please highlight it in your message.
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}