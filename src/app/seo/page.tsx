"use client";

import { Zap, FileText, Link as LinkIcon, MapPin, Search, BarChart } from "lucide-react";
import ServicePageLayout from "@/components/service-template/ServicePageLayout";
import type { ServicePageData } from "@/components/service-template/types";
import { seoFaq } from "@/constants/service-faqs";

const data: ServicePageData = {
  hero: {
    label: "Search Engine Optimization",
    heading: "Own The Search Results.",
    highlight: "Search Results",
    subheading:
      "Ads turn off when you stop paying. SEO is forever. We build domain authority that drives free, consistent, and high-intent traffic.",
    ctas: [
      { label: "Get Free Audit", href: "/contact" },
      { label: "Our Process", href: "/projects", variant: "outline" },
    ],
    icon: Search,
  },
  stack: {
    label: "What We Do",
    title: "Choose Your Stack",
    subtitle: "A full-funnel SEO system — from technical fixes to authority-building content.",
    cards: [
      { icon: Zap, iconColor: "text-yellow-500", iconBg: "bg-yellow-50 dark:bg-yellow-500/10", title: "Technical SEO", description: "We fix the code. Faster load times, clean schema markup, and mobile optimization." },
      { icon: FileText, iconColor: "text-blue-500", iconBg: "bg-blue-50 dark:bg-blue-500/10", title: "Content Strategy", description: "We create high-value assets that answer user questions and rank for intent." },
      { icon: LinkIcon, iconColor: "text-purple-500", iconBg: "bg-purple-50 dark:bg-purple-500/10", title: "Authority Backlinks", description: "High-quality PR and outreach. We get authoritative sites to vouch for you." },
      { icon: MapPin, iconColor: "text-green-500", iconBg: "bg-green-50 dark:bg-green-500/10", title: "Local SEO", description: "Rule your neighborhood. Optimize GMB to capture 'Near Me' searches." },
      { icon: Search, iconColor: "text-[#E30A5C]", iconBg: "bg-pink-50 dark:bg-pink-500/10", title: "Keyword Research", description: "We find 'money keywords' — terms customers use when ready to buy." },
      { icon: BarChart, iconColor: "text-orange-500", iconBg: "bg-orange-50 dark:bg-orange-500/10", title: "Conversion Rate Opt.", description: "Traffic is useless if it doesn't convert. We tweak pages to generate leads." },
    ],
  },
  tech: {
    techs: ["Google Search Console", "Google Analytics 4", "SEMrush", "Ahrefs", "Screaming Frog", "Google Tag Manager", "Google My Business", "PageSpeed Insights"],
  },
  projects: {
    items: [
      { title: "Evolved Hair Transplant", category: "Healthcare SEO", image: "/evoled-uiux.png", tags: ["SEO", "Marketing"] },
      { title: "Sky Digital Service", category: "Broadband SEO", image: "/sky-marketing.png", tags: ["SEO", "Marketing"] },
      { title: "Citi Glass", category: "Automotive SEO", image: "/citiglass-marketing.png", tags: ["SEO", "Marketing"] },
      { title: "Vardhman", category: "Industrial SEO", image: "/vardhman-marketing.png", tags: ["SEO", "Marketing"] },
    ],
  },
  workflow: {
    title: "How We Rank You",
    subtitle: "SEO compounds over time. We focus on quick wins first to get you early traction.",
    steps: [
      { num: "01", title: "Technical & Site Audit", description: "We audit your site's code, speed, schema, and current keyword rankings." },
      { num: "02", title: "Quick-Win Keywords", description: "We target low-competition, high-intent keywords first to build early momentum." },
      { num: "03", title: "Content & Authority", description: "We publish white-hat content and earn high-quality backlinks that compound." },
      { num: "04", title: "Track & Scale", description: "We monitor rankings monthly and double down on what's driving traffic and leads." },
    ],
  },
  faq: seoFaq,
};

export default function SeoPage() {
  return <ServicePageLayout {...data} />;
}
