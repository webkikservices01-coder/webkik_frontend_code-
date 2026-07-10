"use client";

import { Search, Target, Filter, PieChart, MousePointerClick, Layers } from "lucide-react";
import ServicePageLayout from "@/components/service-template/ServicePageLayout";
import type { ServicePageData } from "@/components/service-template/types";

const data: ServicePageData = {
  hero: {
    label: "Performance Marketing",
    heading: "Stop Guessing. Start Scaling.",
    highlight: "Start Scaling",
    subheading:
      "We don't care about 'vanity metrics.' We care about Revenue, ROAS, and Profit. Turn every $1 of ad spend into $5 of profit.",
    ctas: [
      { label: "Get Free Audit", href: "/contact" },
      { label: "See Case Studies", href: "/projects", variant: "outline" },
    ],
    icon: Target,
  },
  stack: {
    label: "What We Do",
    title: "Choose Your Stack",
    subtitle: "A performance system built around revenue, not impressions.",
    cards: [
      { icon: Search, iconColor: "text-blue-500", iconBg: "bg-blue-50 dark:bg-blue-500/10", title: "Google Ads (PPC)", description: "Capture high-intent buyers exactly when they are searching for your solution." },
      { icon: Target, iconColor: "text-[#EA0B53]", iconBg: "bg-pink-50 dark:bg-pink-500/10", title: "Social Ads (Meta)", description: "Scroll-stopping creatives on Instagram & Facebook that drive instant purchases." },
      { icon: Filter, iconColor: "text-purple-500", iconBg: "bg-purple-50 dark:bg-purple-500/10", title: "Funnel Optimization", description: "We build high-converting landing pages that turn traffic into sales." },
      { icon: PieChart, iconColor: "text-yellow-500", iconBg: "bg-yellow-50 dark:bg-yellow-500/10", title: "Data Analytics", description: "Custom dashboards to monitor your LTV, CAC, and attribution models." },
      { icon: MousePointerClick, iconColor: "text-pink-400", iconBg: "bg-pink-50 dark:bg-pink-500/10", title: "Retargeting Loops", description: "Bring back the 97% of visitors who didn't buy with omni-channel pursuit." },
      { icon: Layers, iconColor: "text-cyan-500", iconBg: "bg-cyan-50 dark:bg-cyan-500/10", title: "Creative Strategy", description: "We test 50+ ad variations a week to find the winning format." },
    ],
  },
  tech: {
    techs: ["Google Ads", "Meta Ads Manager", "Google Analytics 4", "Google Tag Manager", "Looker Studio", "Hotjar", "Zapier"],
  },
  projects: {
    items: [
      { title: "Evolved Hair Transplant", category: "Healthcare", image: "/evoled-uiux.png", tags: ["Performance Marketing", "SEO"] },
      { title: "Sky Digital Service", category: "Broadband", image: "/sky-marketing.png", tags: ["Performance Marketing", "SEO"] },
      { title: "Citi Glass", category: "Automotive", image: "/citiglass-marketing.png", tags: ["Performance Marketing", "SEO"] },
      { title: "Vardhman", category: "Industrial", image: "/vardhman-marketing.png", tags: ["Performance Marketing", "SEO"] },
    ],
  },
  workflow: {
    title: "How We Scale",
    subtitle: "We launch, learn, and scale — fast.",
    steps: [
      { num: "01", title: "Hypothesis & Testing", description: "We launch multiple ad angles and audiences with low budget to find winners fast." },
      { num: "02", title: "Optimization", description: "We kill the losers and optimize landing pages to boost conversion rates." },
      { num: "03", title: "Aggressive Scaling", description: "Once ROAS is stable, we increase budget vertically and horizontally to dominate." },
    ],
  },
};

export default function PerformanceMarketingPage() {
  return <ServicePageLayout {...data} />;
}
