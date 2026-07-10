"use client";

import { Video, Target, Users, Zap, BarChart3, PlayCircle } from "lucide-react";
import ServicePageLayout from "@/components/service-template/ServicePageLayout";
import type { ServicePageData } from "@/components/service-template/types";

const data: ServicePageData = {
  hero: {
    label: "Social Media Marketing",
    heading: "Stop Posting. Start Growing.",
    highlight: "Start Growing",
    subheading:
      "We turn followers into fans and likes into leads. Data-driven strategies for brands that want to dominate Instagram, LinkedIn, and YouTube.",
    ctas: [
      { label: "Get Free Audit", href: "/contact" },
      { label: "See Our Work", href: "/projects", variant: "outline" },
    ],
    icon: Video,
  },
  stack: {
    label: "What We Do",
    title: "Choose Your Stack",
    subtitle: "Content, ads, and community management built to convert attention into revenue.",
    cards: [
      { icon: Video, iconColor: "text-pink-500", iconBg: "bg-pink-50 dark:bg-pink-500/10", title: "Content Creation", description: "High-quality Reels, carousels, and graphics that stop the scroll." },
      { icon: Target, iconColor: "text-blue-500", iconBg: "bg-blue-50 dark:bg-blue-500/10", title: "Paid Advertising", description: "Meta (Fb/Insta) & LinkedIn Ads strategies that bring high ROAS and quality leads." },
      { icon: Users, iconColor: "text-purple-500", iconBg: "bg-purple-50 dark:bg-purple-500/10", title: "Community Mgmt", description: "We don't just post; we talk to your audience, building trust and loyal fans." },
      { icon: Zap, iconColor: "text-yellow-500", iconBg: "bg-yellow-50 dark:bg-yellow-500/10", title: "Influencer Marketing", description: "Connect with the right influencers to explode your brand awareness instantly." },
      { icon: BarChart3, iconColor: "text-green-500", iconBg: "bg-green-50 dark:bg-green-500/10", title: "Analytics & Strategy", description: "Data-driven decisions. We track every like, click, and sale to optimize growth." },
      { icon: PlayCircle, iconColor: "text-red-500", iconBg: "bg-red-50 dark:bg-red-500/10", title: "Video Production", description: "Full-fledged shoots, editing, and scriptwriting for your brand's storytelling." },
    ],
  },
  tech: {
    techs: ["Meta Business Suite", "LinkedIn Campaign Manager", "CapCut", "Adobe Premiere Pro", "Canva", "Later", "Google Analytics 4"],
  },
  projects: {
    items: [
      { title: "Evolved Hair Transplant", category: "Healthcare", image: "/evoled-uiux.png", tags: ["Social Media Marketing"] },
      { title: "Sky Digital Service", category: "Broadband", image: "/sky-marketing.png", tags: ["Social Media Marketing"] },
      { title: "Citi Glass", category: "Automotive", image: "/citiglass-marketing.png", tags: ["Social Media Marketing"] },
    ],
  },
  workflow: {
    title: "Development Workflow",
    subtitle: "Systematic content engineering from audit to optimization.",
    steps: [
      { num: "01", title: "Audit & Strategy", description: "We analyze your current presence and build a custom roadmap." },
      { num: "02", title: "Creation", description: "Our team scripts, shoots, and edits viral-worthy content." },
      { num: "03", title: "Launch", description: "We post, engage, and run ads to maximize visibility." },
      { num: "04", title: "Optimize", description: "We analyze data weekly and double down on what works." },
    ],
  },
};

export default function SocialMediaMarketingPage() {
  return <ServicePageLayout {...data} />;
}
