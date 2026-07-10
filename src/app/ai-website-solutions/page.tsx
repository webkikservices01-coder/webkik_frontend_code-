"use client";

import { Sparkles, UserCheck, LayoutTemplate, TrendingUp, FlaskConical } from "lucide-react";
import ServicePageLayout from "@/components/service-template/ServicePageLayout";
import type { ServicePageData } from "@/components/service-template/types";

const data: ServicePageData = {
  hero: {
    label: "AI Powered Website Solutions",
    heading: "Websites That Learn, Personalize, and Convert.",
    highlight: "Personalize",
    subheading:
      "Intelligent platforms that leverage machine learning to automate design, personalize content, and drive unprecedented engagement — all without sacrificing your brand voice.",
    ctas: [
      { label: "Let's Build an App", href: "/contact" },
      { label: "Check Our Work", href: "/projects", variant: "outline" },
    ],
    icon: Sparkles,
  },
  stack: {
    label: "The Definition",
    title: "What Are AI Website Solutions?",
    subtitle: "Intelligent platforms that automate design, personalize content, and continuously optimize for growth.",
    cards: [
      { icon: UserCheck, iconColor: "text-[#EA0B60]", iconBg: "bg-pink-50 dark:bg-pink-500/10", title: "Dynamic Personalization", description: "Tailor content and user journeys in real-time based on visitor behavior, preferences, and intent signals." },
      { icon: LayoutTemplate, iconColor: "text-blue-500", iconBg: "bg-blue-50 dark:bg-blue-500/10", title: "Automated Design", description: "AI-driven design tools that generate layouts, color systems, typography, and imagery from your brand DNA." },
      { icon: TrendingUp, iconColor: "text-purple-500", iconBg: "bg-purple-50 dark:bg-purple-500/10", title: "Predictive Optimization", description: "Analyze user data to predict trends, anticipate needs, and continuously optimize conversion paths." },
      { icon: FlaskConical, iconColor: "text-green-500", iconBg: "bg-green-50 dark:bg-green-500/10", title: "Continuous A/B Testing", description: "Ongoing experimentation and data-driven iteration that keeps your site improving after launch." },
    ],
  },
  tech: {
    techs: ["OpenAI API", "Claude API", "Vercel AI SDK", "Supabase", "Next.js", "Framer Motion", "Figma", "Webflow"],
  },
  projects: {
    items: [
      { title: "Mangal Prem", category: "AI-Enhanced Website", image: "/mangal-prem-ui.png", tags: ["Next.js", "Personalization"] },
      { title: "Civic Eye", category: "Smart Dashboard", image: "/civic-uiux.png", tags: ["Data Visualization", "UI/UX"] },
      { title: "Evolved Hair Transplant", category: "Healthcare Website", image: "/evoled-uiux.png", tags: ["Conversion Optimization", "SEO"] },
    ],
  },
  workflow: {
    title: "Development Workflow",
    subtitle: "Systematic engineering from initial architecture through to live deployment. No surprises — just results.",
    steps: [
      { num: "01", title: "Discovery & Strategy", description: "We delve deep into your brand's needs, audience, and objectives to craft a bespoke AI strategy aligned with your business goals." },
      { num: "02", title: "Intelligent Design", description: "Our AI architects collaborate with human designers to create visually stunning, conversion-focused interfaces tailored to your users." },
      { num: "03", title: "AI-Powered Development", description: "We build your website using cutting-edge AI tools — generating production-ready code with maximum efficiency and performance." },
      { num: "04", title: "Launch & Evolve", description: "Deploy your intelligent website and leverage ongoing AI analysis for continuous optimization, A/B testing, and improvement." },
    ],
  },
};

export default function AiWebsiteSolutionsPage() {
  return <ServicePageLayout {...data} />;
}
