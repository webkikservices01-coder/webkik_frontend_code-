"use client";

import { ShoppingCart, CalendarClock, UserCircle, LayoutTemplate } from "lucide-react";
import ServicePageLayout from "@/components/service-template/ServicePageLayout";
import type { ServicePageData } from "@/components/service-template/types";

const data: ServicePageData = {
  hero: {
    label: "Landing Page Development",
    heading: "Pages Built to Convert From the First Scroll.",
    highlight: "Convert",
    subheading:
      "High-speed, high-conversion landing pages for product launches, events, and personal brands — built fast and tuned for results.",
    ctas: [
      { label: "Start Your Project", href: "/contact" },
      { label: "Check Our Work", href: "/projects", variant: "outline" },
    ],
    icon: LayoutTemplate,
  },
  stack: {
    title: "Choose Your Stack",
    subtitle: "Whether you need a blazing-fast custom website or a flexible CMS, we have the engineering depth to deliver it right.",
    cards: [
      {
        icon: ShoppingCart,
        iconColor: "text-[#EA0B60]",
        iconBg: "bg-pink-50 dark:bg-pink-500/10",
        title: "Ecommerce",
        description: "Product pages, promotional campaigns, and collection pages built to maximise sales.",
      },
      {
        icon: CalendarClock,
        iconColor: "text-orange-500",
        iconBg: "bg-orange-50 dark:bg-orange-500/10",
        title: "Event / Webinar",
        description: "Deadline-driven pages that create urgency and fill seats for events, launches, and live sessions.",
      },
      {
        icon: UserCircle,
        iconColor: "text-blue-500",
        iconBg: "bg-blue-50 dark:bg-blue-500/10",
        title: "Personal Brand",
        description: "Authority-building pages for coaches, consultants, and creators — your brand, elevated.",
      },
    ],
  },
  tech: {
    techs: ["React.js", "Next.js", "Tailwind CSS", "Framer Motion", "TypeScript", "Node.js", "Vercel", "Figma"],
  },
  projects: {
    items: [
      { title: "Citi Glass", category: "Lead-Gen Landing Page", image: "/citiglass-marketing.png", tags: ["Performance Marketing", "SEO"], href: "https://citiglass.co.in/" },
      { title: "Sky Digital Service", category: "Broadband Landing Page", image: "/sky-marketing.png", tags: ["Performance Marketing", "SEO"], href: "https://skydigitalservice.net/" },
      { title: "Vardhman", category: "Industrial Landing Page", image: "/vardhman-marketing.png", tags: ["Performance Marketing", "SEO"], href: "https://www.vardhman.world/" },
      { title: "Evolved Hair Transplant", category: "Healthcare Landing Page", image: "/evoled-uiux.png", tags: ["Performance Marketing", "SEO"], href: "https://evolvedhairindia.com/" },
    ],
  },
  workflow: {
    title: "Development Workflow",
    subtitle: "Systematic engineering from initial architecture through to live deployment. No surprises — just results.",
    steps: [
      { num: "01", title: "Discovery & Call", description: "Understanding your offer, audience, and conversion goal before any design begins." },
      { num: "02", title: "Design", description: "Crafting a high-converting layout with a clear copy hierarchy and visual flow." },
      { num: "03", title: "Build & Animate", description: "Building fast, animated, mobile-first pages with React, Next.js, and Framer Motion." },
      { num: "04", title: "Launch", description: "Testing, analytics, and tracking wired in before going live." },
    ],
  },
};

export default function LandingPageDevelopmentPage() {
  return <ServicePageLayout {...data} />;
}
