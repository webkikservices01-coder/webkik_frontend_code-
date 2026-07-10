"use client";

import { PenTool, BoxSelect, Layers, Printer } from "lucide-react";
import ServicePageLayout from "@/components/service-template/ServicePageLayout";
import type { ServicePageData } from "@/components/service-template/types";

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
      { icon: Layers, iconColor: "text-[#EA0B60]", iconBg: "bg-pink-50 dark:bg-pink-500/10", title: "Brand Guidelines", description: "Usage rules manual." },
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
  faq: [
    { question: "What is included in a Brand Identity package?", answer: "Our standard package includes a primary logo, secondary marks, color palette, typography system, and a comprehensive brand guideline book. We can also include stationery and social media kits." },
    { question: "How long does the branding process take?", answer: "Typically, a full brand identity project takes 2-4 weeks. This allows time for research, concept development, and refinements to ensure everything is perfect." },
    { question: "Do you provide source files?", answer: "Absolutely. You will receive all final files in AI, EPS, PDF, PNG, and SVG formats, ensuring your logo looks crisp on everything from a business card to a billboard." },
    { question: "Can you rebrand an existing company?", answer: "Yes! We specialize in rebranding. We analyze what's working, what isn't, and modernize your visual identity while keeping your core values intact." },
  ],
};

export default function BrandingPage() {
  return <ServicePageLayout {...data} />;
}
