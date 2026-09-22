"use client";

import Link from "@/shims/next-link";
import { Menu, X, ChevronDown, ChevronRight, Calendar, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import React, { useState, useEffect, Suspense } from "react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import Image from "@/shims/next-image";
import { usePathname } from "@/shims/next-navigation";

const Logo = () => (
  <Link href="/" className="shrink-0">
    <Image src="/logo.png" alt="Webkik Logo" width={140} height={45} priority className="object-contain" />
  </Link>
);

type ServiceTabId = "design" | "development" | "marketing";

const servicesTabs: Record<ServiceTabId, { label: string; items: { name: string; href: string }[] }> = {
  design: {
    label: "Design",
    items: [
      { name: "Website Design", href: "/ui-ux-design/" },
      { name: "Mobile App Design", href: "/web-mobile-design/" },
      { name: "Logo Design", href: "/logo-design/" },
      { name: "Branding", href: "/branding/" },
      { name: "Creative Motion Graphic", href: "/creative-motion-graphic/" },
    ],
  },
  development: {
    label: "Development",
    items: [
      { name: "Website Development", href: "/web-development/" },
      { name: "Mobile Development", href: "/mobile-development/" },
      { name: "Landing Page Development", href: "/landing-page-development/" },
      { name: "Native App Development", href: "/native-app-development/" },
      { name: "Hybrid App Development", href: "/hybrid-app-development/" },
      { name: "AI Chatbot Development", href: "/ai-chatbot-development/" },
      { name: "AI Agent Development", href: "/ai-agent-development/" },
      { name: "AI Powered Website Solutions", href: "/ai-website-solutions/" },
      { name: "AI Powered Video", href: "/ai-video-generation/" },
      { name: "AI Powered Illustrations", href: "/ai-video-illustrations/" },
    ],
  },
  marketing: {
    label: "Marketing",
    items: [
      { name: "Search Engine Optimization, AEO, & GEO", href: "/seo/" },
      { name: "Meta Ads", href: "/performance-marketing/" },
      { name: "Google Ads", href: "/performance-marketing/" },
      { name: "SMO (Social Media Optimization)", href: "/social-media-marketing/" },
      { name: "Influencer Marketing", href: "/social-media-marketing/" },
    ],
  },
};

const serviceTabOrder: ServiceTabId[] = ["design", "development", "marketing"];

// keep legacy flat list for mobile menu
const servicesMenu = [
  { title: "Design", items: servicesTabs.design.items },
  { title: "Development", items: servicesTabs.development.items },
  { title: "Marketing", items: servicesTabs.marketing.items },
];

function NavbarContent() {
  const pathname = usePathname();
  const [menuState, setMenuState] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [servicesHovered, setServicesHovered] = useState(false);
  const [activeServicesTab, setActiveServicesTab] = useState<ServiceTabId>("design");
  const [activeMobileTab, setActiveMobileTab] = useState<ServiceTabId | null>(null);
  const [contactHovered, setContactHovered] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuState(false);
  }, [pathname]);

  const isUrlActive = (targetHref: string) => {
    if (!targetHref || targetHref === "#") return false;
    return pathname.replace(/\/$/, "") === targetHref.replace(/\/$/, "");
  };

  if (!mounted) return null;

  return (
    <header>
      {/* font-sans ki jagah font-sans use kiya hai */}
      <nav className="fixed z-50 w-full top-0 font-sans">
        <div
          className={cn(
            "mx-auto transition-all duration-300 w-full",
            isScrolled
              ? "bg-white/95 shadow-md border-b backdrop-blur-md py-3"
              : "bg-transparent py-5"
          )}
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-8 flex items-center justify-between relative">

            {/* Desktop Left Nav */}
            <div className="hidden lg:flex flex-1 justify-end items-center gap-8 pr-12">
              <Link href="/" className={cn("text-[17px] font-medium transition-colors hover:text-[#E30A5C]", pathname === "/" ? "text-[#E30A5C]" : "text-gray-800")}>
                Home
              </Link>
              <Link href="/about-us/" className={cn("text-[17px] font-medium transition-colors hover:text-[#E30A5C]", pathname === "/about-us" ? "text-[#E30A5C]" : "text-gray-800")}>
                About us
              </Link>

              <div
                className="relative py-4 cursor-pointer"
                onMouseEnter={() => setServicesHovered(true)}
                onMouseLeave={() => setServicesHovered(false)}
              >
                <div className={cn("flex items-center gap-1 text-[17px] font-medium transition-colors", servicesHovered || pathname.includes('development') || pathname.includes('design') ? "text-[#E30A5C]" : "text-gray-800")}>
                  Services
                  {/* {servicesHovered ? <ChevronDown size={18} className="text-[#E30A5C] transition-transform duration-200" /> : <ChevronRight size={18} className="transition-transform duration-200" />} */}
                  <ChevronDown
  size={18}
  className={cn(
    "transition-transform duration-200",
    servicesHovered ? "text-[#E30A5C] rotate-180" : "text-gray-800"
  )}
/>
                </div>

                {/* Mega Menu - Fixed Position to center on screen */}
                <AnimatePresence>
                  {servicesHovered && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="fixed left-0 right-0 mx-auto top-[85px] w-[95%] max-w-[1200px] z-50 cursor-default"
                    >
                      {/* Invisible hover bridge to prevent menu from closing when moving mouse down */}
                      <div className="absolute -top-6 left-0 w-full h-6 bg-transparent" />

                      <div className="bg-white rounded-xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] border border-gray-100 overflow-hidden flex relative">
                        {/* Left: Tab Buttons */}
                        <div className="flex flex-col w-52 bg-gray-50 border-r border-pink-100 p-3 gap-1 shrink-0 justify-center">
                          {serviceTabOrder.map((tabId) => (
                            <button
                              key={tabId}
                              onMouseEnter={() => setActiveServicesTab(tabId)}
                              onClick={() => setActiveServicesTab(tabId)}
                              className={cn(
                                "w-full text-left px-5 py-3 rounded-lg text-[15px] font-semibold transition-all duration-200 cursor-pointer",
                                activeServicesTab === tabId
                                  ? "bg-[#E30A5C] text-white shadow-sm"
                                  : "text-gray-600 hover:bg-[#E30A5C]/10 hover:text-[#E30A5C]"
                              )}
                            >
                              {servicesTabs[tabId].label}
                            </button>
                          ))}
                        </div>

                        {/* Right: Items Panel */}
                        <div className="flex-1 p-7 min-h-[180px]">
                          <AnimatePresence mode="wait">
                            <motion.ul
                              key={activeServicesTab}
                              initial={{ opacity: 0, x: 8 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0, x: -8 }}
                              transition={{ duration: 0.15 }}
                              className={cn(
                                "grid gap-x-12 gap-y-4 content-start h-full",
                                activeServicesTab === "development" ? "grid-cols-2" : "grid-cols-1"
                              )}
                            >
                              {servicesTabs[activeServicesTab].items.map((item) => (
                                <li key={item.name}>
                                  <Link
                                    href={item.href}
                                    className={cn(
                                      "text-[15px] block transition-colors leading-snug font-medium relative w-fit group",
                                      isUrlActive(item.href) ? "text-[#E30A5C]" : "text-gray-600 hover:text-[#E30A5C]"
                                    )}
                                  >
                                    {item.name}
                                    <span
                                      className={cn(
                                        "absolute left-0 bottom-[-2px] h-[2px] bg-[#E30A5C] transition-all duration-300 ease-out",
                                        isUrlActive(item.href) ? "w-full" : "w-0 group-hover:w-full"
                                      )}
                                    />
                                  </Link>
                                </li>
                              ))}
                            </motion.ul>
                          </AnimatePresence>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Centered Logo */}
            <div className="shrink-0 flex items-center justify-center z-10">
              <Logo />
            </div>

            {/* Desktop Right Nav */}
            <div className="hidden lg:flex flex-1 justify-between items-center pl-12">
              <div className="flex items-center gap-8">
                 <Link href="/blogs" className={cn("text-[17px] font-medium transition-colors hover:text-[#E30A5C]", pathname === "/blogs" ? "text-[#E30A5C]" : "text-gray-800")}>
                  Blogs
                </Link>
                <Link href="/projects/" className={cn("text-[17px] font-medium transition-colors hover:text-[#E30A5C]", pathname === "/projects" ? "text-[#E30A5C]" : "text-gray-800")}>
                  Portfolio
                </Link>
                {/* <Link href="/awards" className={cn("text-[17px] font-medium transition-colors hover:text-[#E30A5C]", pathname === "/awards" ? "text-[#E30A5C]" : "text-gray-800")}>
                  Awards
                </Link> */}
                {/* <Link href="/blogs" className={cn("text-[17px] font-medium transition-colors hover:text-[#E30A5C]", pathname === "/blogs" ? "text-[#E30A5C]" : "text-gray-800")}>
                  Blogs
                </Link> */}
              </div>

              {/* Contact Button */}
              <div className="relative shrink-0" onMouseEnter={() => setContactHovered(true)} onMouseLeave={() => setContactHovered(false)}>
                <Button className="bg-[#E30A5C] hover:bg-[#7a1534] text-white rounded-md px-6 py-2 h-11 text-[15px] font-medium transition-all flex items-center gap-1 shadow-md">
                  Contact Us <ChevronDown size={18} className={cn("transition-transform duration-200", contactHovered && "rotate-180")} />
                </Button>

                <AnimatePresence>
                  {contactHovered && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 top-[100%] mt-2 w-52 bg-white border border-gray-100 rounded-lg shadow-xl z-50 overflow-hidden"
                    >
                      <div className="p-2 flex flex-col gap-1">
                        <Link href="/contact?mode=book" className="flex items-center gap-2 p-3 text-sm font-medium text-gray-700 hover:bg-[#E30A5C]/10 hover:text-[#E30A5C] rounded-md transition-all">
                          <Calendar size={16} className="text-[#E30A5C]" /> Book 1 on 1
                        </Link>
                        <Link href="/contact?mode=message" className="flex items-center gap-2 p-3 text-sm font-medium text-gray-700 hover:bg-[#E30A5C]/10 hover:text-[#E30A5C] rounded-md transition-all">
                          <MessageSquare size={16} className="text-[#E30A5C]" /> Get Quote
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="lg:hidden flex items-center justify-end flex-1">
              <button type="button" aria-label={menuState ? "Close menu" : "Open menu"} aria-expanded={menuState} onClick={() => setMenuState(!menuState)} className="relative z-20 p-2 text-gray-800">
                {menuState ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {menuState && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="lg:hidden bg-white border-t overflow-hidden shadow-xl"
              >
                <div className="px-6 py-4 max-h-[80vh] overflow-y-auto">
                  <ul className="flex flex-col space-y-4">
                    <li><Link href="/" onClick={() => setMenuState(false)} className="text-[17px] font-medium text-gray-800">Home</Link></li>
                    <li><Link href="/about-us/" onClick={() => setMenuState(false)} className="text-[17px] font-medium text-gray-800">About us</Link></li>
                    <li className="border-y py-4 my-2">
                      <div className="text-[17px] font-semibold text-[#E30A5C] mb-3">Services</div>
                      <div className="flex flex-col gap-2">
                        {serviceTabOrder.map((tabId) => (
                          <div key={tabId}>
                            <button
                              onClick={() => setActiveMobileTab(activeMobileTab === tabId ? null : tabId)}
                              className={cn(
                                "w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-[15px] font-semibold transition-all duration-200",
                                activeMobileTab === tabId
                                  ? "bg-[#E30A5C] text-white"
                                  : "bg-gray-100 text-gray-700"
                              )}
                            >
                              {servicesTabs[tabId].label}
                              <ChevronDown
                                size={16}
                                className={cn(
                                  "transition-transform duration-200",
                                  activeMobileTab === tabId ? "rotate-180" : ""
                                )}
                              />
                            </button>
                            <AnimatePresence>
                              {activeMobileTab === tabId && (
                                <motion.ul
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: "auto" }}
                                  exit={{ opacity: 0, height: 0 }}
                                  transition={{ duration: 0.2 }}
                                  className="overflow-hidden pl-4 mt-1 border-l-2 border-[#E30A5C]/30"
                                >
                                  {servicesTabs[tabId].items.map((item) => (
                                    <li key={item.name} className="py-1.5">
                                      <Link
                                        href={item.href}
                                        onClick={() => setMenuState(false)}
                                        className="text-sm text-gray-600 font-medium hover:text-[#E30A5C] transition-colors"
                                      >
                                        {item.name}
                                      </Link>
                                    </li>
                                  ))}
                                </motion.ul>
                              )}
                            </AnimatePresence>
                          </div>
                        ))}
                      </div>
                    </li>

                    <li><Link href="/projects/" onClick={() => setMenuState(false)} className="text-[17px] font-medium text-gray-800">Portfolio</Link></li>
                    <li><Link href="/awards" onClick={() => setMenuState(false)} className="text-[17px] font-medium text-gray-800">Awards</Link></li>
                    <li><Link href="/blogs" onClick={() => setMenuState(false)} className="text-[17px] font-medium text-gray-800">Blogs</Link></li>
                  </ul>

                  <div className="mt-6 space-y-3">
                    <Link href="/contact?mode=book" onClick={() => setMenuState(false)} className="flex items-center justify-center w-full gap-2 p-3 bg-[#E30A5C]/10 text-[#E30A5C] rounded-md font-medium text-[15px]">
                      <Calendar size={18} /> Book 1:1 consultation
                    </Link>
                    <Link href="/contact?mode=message" onClick={() => setMenuState(false)} className="flex items-center justify-center w-full gap-2 p-3 bg-[#E30A5C] text-white rounded-md font-medium text-[15px]">
                      <MessageSquare size={18} /> Send a Message
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>
    </header>
  );
}

export default function HeroNavbar() {
  return (
    <Suspense fallback={null}>
      <NavbarContent />
    </Suspense>
  );
}