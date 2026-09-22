"use client";

import { Brain, Bot, Wrench, GitBranch, Globe, ShieldCheck, BarChart4 } from "lucide-react";
import ServicePageLayout from "@/components/service-template/ServicePageLayout";
import type { ServicePageData } from "@/components/service-template/types";

const data: ServicePageData = {
  hero: {
    label: "AI Agent Development",
    heading: "Build Intelligent Agents That Think, Act & Learn.",
    highlight: "Think, Act & Learn",
    subheading:
      "Software that decides — not just responds. We design, train, and deploy autonomous AI agents that reason, call tools, and take real action across your stack.",
    ctas: [
      { label: "Let's Build an App", href: "/contact" },
      { label: "Check Our Work", href: "/projects", variant: "outline" },
    ],
    icon: Brain,
  },
  stack: {
    label: "Features",
    title: "Everything An Agent Needs To Be Useful",
    subtitle: "Reasoning, memory, and autonomy — engineered into every deployment.",
    cards: [
      { icon: Bot, iconColor: "text-[#E30A5C]", iconBg: "bg-pink-50 dark:bg-pink-500/10", title: "Custom LLM Training", description: "Fine-tuned on your docs, tone and product knowledge." },
      { icon: Wrench, iconColor: "text-blue-500", iconBg: "bg-blue-50 dark:bg-blue-500/10", title: "Tool Calling & Actions", description: "Agents call APIs, query databases and take real actions across your stack." },
      { icon: GitBranch, iconColor: "text-purple-500", iconBg: "bg-purple-50 dark:bg-purple-500/10", title: "Autonomous Workflows", description: "From simple chatbots to multi-step workflows that run with little or no human input." },
      { icon: Globe, iconColor: "text-green-500", iconBg: "bg-green-50 dark:bg-green-500/10", title: "Multi-Channel & Multilingual", description: "Web, WhatsApp, Slack, voice — speaking 50+ languages out of the box." },
      { icon: ShieldCheck, iconColor: "text-orange-500", iconBg: "bg-orange-50 dark:bg-orange-500/10", title: "Guardrails & Safety", description: "Content filters, PII redaction, and policies tuned to your brand voice." },
      { icon: BarChart4, iconColor: "text-yellow-500", iconBg: "bg-yellow-50 dark:bg-yellow-500/10", title: "Analytics & Evals", description: "Conversation analytics, automated evals and dashboards to track quality." },
    ],
  },
  tech: {
    techs: ["OpenAI API", "Claude API", "LangChain", "LangGraph", "Supabase", "Zapier"],
  },
  projects: {
    items: [
      { title: "Mangal Prem", category: "AI-Integrated Platform", image: "/mangal-prem-ui.png", tags: ["Automation", "OpenAI API"] },
      { title: "OvenCharm Bakery", category: "AI-Integrated Platform", image: "/oven.png", tags: ["Automation", "Workflow"] },
      { title: "Civic Eye: Smart City App", category: "Civic Tech", image: "/Desktop - 13.jpg", tags: ["React Native", "Agent Workflows"] },
    ],
  },
  workflow: {
    title: "Development Workflow",
    subtitle: "Systematic engineering from initial architecture through to live deployment. No surprises — just results.",
    steps: [
      { num: "01", title: "Discover", description: "Workshops to map use cases, success metrics and the data sources your agent will need." },
      { num: "02", title: "Design", description: "We architect the agent: model choice, tools, memory, guardrails and conversation flows." },
      { num: "03", title: "Build", description: "Rapid iterations with prompt engineering, tool integrations and a private staging chatbot." },
      { num: "04", title: "Deploy", description: "Ship to web, Slack, WhatsApp or your product — with monitoring, logging and rate limits." },
      { num: "05", title: "Optimize", description: "Evaluate real conversations, fine-tune prompts and add capabilities as usage grows." },
    ],
  },
};

export default function AiAgentDevelopmentPage() {
  return <ServicePageLayout {...data} />;
}
