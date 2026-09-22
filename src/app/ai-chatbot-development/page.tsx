"use client";

import { Bot, Wrench, ShieldCheck, Globe, Plug, BarChart4, Layers, Clock } from "lucide-react";
import ServicePageLayout from "@/components/service-template/ServicePageLayout";
import type { ServicePageData } from "@/components/service-template/types";

const data: ServicePageData = {
  hero: {
    label: "AI Chatbot Development",
    heading: "Build Chatbots That Actually Understand Your Users.",
    highlight: "Understand Your Users",
    subheading:
      "From custom GPT integrations to fully autonomous AI agents — we design, train, and deploy intelligent chatbots tailored to your business workflows.",
    ctas: [
      { label: "Let's Build an App", href: "/contact" },
      { label: "Check Our Work", href: "/projects", variant: "outline" },
    ],
    icon: Bot,
  },
  stack: {
    label: "Features",
    title: "Everything Your Chatbot Needs",
    subtitle: "Built-in capabilities that take your bot from a script to a real team member.",
    tabs: [
      {
        id: "core",
        label: "Core Capabilities",
        cards: [
          { icon: Bot, iconColor: "text-[#E30A5C]", iconBg: "bg-pink-50 dark:bg-pink-500/10", title: "Custom LLM Training", description: "Fine-tuned on your docs, tone and product knowledge." },
          { icon: Wrench, iconColor: "text-blue-500", iconBg: "bg-blue-50 dark:bg-blue-500/10", title: "Tool Calling", description: "Bots that take actions — book, refund, update CRM." },
          { icon: ShieldCheck, iconColor: "text-purple-500", iconBg: "bg-purple-50 dark:bg-purple-500/10", title: "Enterprise Security", description: "SOC2-ready architecture, encryption, private deployments." },
          { icon: Globe, iconColor: "text-green-500", iconBg: "bg-green-50 dark:bg-green-500/10", title: "Multilingual", description: "Native support for 50+ languages out of the box." },
        ],
      },
      {
        id: "scale",
        label: "Scale & Support",
        cards: [
          { icon: Plug, iconColor: "text-orange-500", iconBg: "bg-orange-50 dark:bg-orange-500/10", title: "100+ Integrations", description: "Slack, HubSpot, Zendesk, Shopify, WhatsApp & more." },
          { icon: BarChart4, iconColor: "text-yellow-500", iconBg: "bg-yellow-50 dark:bg-yellow-500/10", title: "Analytics Dashboard", description: "Track intent, satisfaction, deflection and ROI." },
          { icon: Layers, iconColor: "text-cyan-500", iconBg: "bg-cyan-50 dark:bg-cyan-500/10", title: "Omnichannel", description: "Web, mobile, voice, social — one brain, many surfaces." },
          { icon: Clock, iconColor: "text-[#E30A5C]", iconBg: "bg-pink-50 dark:bg-pink-500/10", title: "24/7 Availability", description: "Always on, instant responses, infinite scale." },
        ],
      },
    ],
  },
  tech: {
    techs: ["OpenAI API", "Claude API", "LangChain", "Pinecone", "Supabase", "WhatsApp Business API", "Node.js", "Python"],
  },
  projects: {
    items: [
      { title: "Mangal Prem", category: "AI-Integrated Platform", image: "/mangal-prem-ui.png", tags: ["Node.js", "OpenAI API"] },
      { title: "OvenCharm Bakery", category: "AI-Integrated Platform", image: "/oven.png", tags: ["Node.js", "Chatbot"] },
      { title: "Civic Eye: Smart City App", category: "Civic Tech", image: "/Desktop - 13.jpg", tags: ["React Native", "Automation"] },
    ],
  },
  workflow: {
    title: "Development Workflow",
    subtitle: "Systematic engineering from initial architecture through to live deployment. No surprises — just results.",
    steps: [
      { num: "01", title: "Discovery & Strategy", description: "We map your goals, target users, data sources and the success metrics that matter." },
      { num: "02", title: "Design & Train", description: "Conversation flows are crafted and the model is fine-tuned on your knowledge base." },
      { num: "03", title: "Build & Integrate", description: "Connect to CRM, helpdesk, Slack, WhatsApp, web — wherever your users live." },
      { num: "04", title: "Test & QA", description: "Adversarial testing, guardrails, hallucination checks and red team review." },
      { num: "05", title: "Launch", description: "Ship to production with analytics, logging and zero-downtime deployments." },
      { num: "06", title: "Iterate & Scale", description: "Continuous improvement loops driven by real conversation data." },
    ],
  },
};

export default function AiChatbotDevelopmentPage() {
  return <ServicePageLayout {...data} />;
}
