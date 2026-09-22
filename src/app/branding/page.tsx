"use client";

import { PenTool, BoxSelect, Layers, Printer } from "lucide-react";
import ServicePageLayout from "@/components/service-template/ServicePageLayout";
import type { ServicePageData } from "@/components/service-template/types";
import { brandingFaq } from "@/constants/service-faqs";

const data: ServicePageData = {
  hero: {
    label: "Branding",
    heading: "Identity That Defines You.",
    highlight: "Defines You",
    subheading:
      "We craft timeless brand identities. From logos to comprehensive guidelines, we ensure your business speaks the right language.",
    ctas: [
      { label: "Start Branding", href: "/contact" },
      { label: "View Portfolio", href: "/projects", variant: "outline" },
    ],
    icon: PenTool,
  },
  stack: {
    label: "What We Build",
    title: "Identity System",
    subtitle: "We deliver a cohesive look. From the distinct logo mark to typography and color palettes.",
    cards: [
      { icon: PenTool, iconColor: "text-blue-500", iconBg: "bg-blue-50 dark:bg-blue-500/10", title: "Logo Design", description: "Scalable vector logos." },
      { icon: BoxSelect, iconColor: "text-purple-500", iconBg: "bg-purple-50 dark:bg-purple-500/10", title: "Visual Strategy", description: "Mood, tone & imagery." },
      { icon: Layers, iconColor: "text-[#E30A5C]", iconBg: "bg-pink-50 dark:bg-pink-500/10", title: "Brand Guidelines", description: "Usage rules manual." },
      { icon: Printer, iconColor: "text-green-500", iconBg: "bg-green-50 dark:bg-green-500/10", title: "Stationery", description: "Cards & letterheads." },
    ],
  },
  tech: {
    techs: ["Figma", "Adobe Illustrator", "Photoshop", "InDesign", "Procreate"],
  },
  projects: {
    items: [
      { title: "House Of King", category: "Branding", image: "/house-of-king.jpeg" },
      { title: "Dobaara.com", category: "Branding", image: "/dobarraa.png" },
      { title: "DealZook", category: "Branding", image: "/dealzook.jpeg" },
    ],
  },
  workflow: {
    title: "Development Workflow",
    subtitle: "From discovery to a comprehensive, launch-ready brand book.",
    steps: [
      { num: "01", title: "Discovery", description: "We dive deep into your business model and competitor landscape to find the gap." },
      { num: "02", title: "Strategy", description: "We build a strategic framework that positions your brand uniquely in the mind." },
      { num: "03", title: "Visuals", description: "We translate strategy into visuals — crafting logos, typography, and palettes." },
      { num: "04", title: "Launch", description: "We prepare you for launch with a comprehensive brand book ensuring consistency." },
    ],
  },
  faq: brandingFaq,
};

export default function BrandingPage() {
  return <ServicePageLayout {...data} />;
}
