"use client";

import {
  BrainCircuit, MessageSquareCode, ScanFace, BarChart4,
  Workflow, Network, Bot, Database,
} from "lucide-react";
import ServicePageLayout from "@/components/service-template/ServicePageLayout";
import type { ServicePageData } from "@/components/service-template/types";

const data: ServicePageData = {
  hero: {
    label: "AI & Full-Stack Development",
    heading: "Smarter Tools, Real Intelligence.",
    highlight: "Real Intelligence",
    subheading:
      "We build custom AI solutions, from LLM-powered chatbots to predictive analytics engines, that automate workflows and unlock data potential.",
    ctas: [
      { label: "Build AI Solution", href: "/contact" },
      { label: "Explore Demos", href: "/projects", variant: "outline" },
    ],
    icon: BrainCircuit,
  },
  stack: {
    label: "What We Build",
    title: "Intelligent Capabilities",
    subtitle: "From generative AI to data pipelines, built on production-grade infrastructure.",
    cards: [
      { icon: BrainCircuit, iconColor: "text-[#EA0B60]", iconBg: "bg-pink-50 dark:bg-pink-500/10", title: "Generative AI", description: "Content & code generation using GPT-4 / Claude." },
      { icon: MessageSquareCode, iconColor: "text-blue-500", iconBg: "bg-blue-50 dark:bg-blue-500/10", title: "Smart Chatbots", description: "Customer support agents trained on your data." },
      { icon: ScanFace, iconColor: "text-purple-500", iconBg: "bg-purple-50 dark:bg-purple-500/10", title: "Computer Vision", description: "Object detection, OCR & facial recognition." },
      { icon: BarChart4, iconColor: "text-yellow-500", iconBg: "bg-yellow-50 dark:bg-yellow-500/10", title: "Predictive Analytics", description: "Forecasting trends based on historical data." },
      { icon: Workflow, iconColor: "text-green-500", iconBg: "bg-green-50 dark:bg-green-500/10", title: "Process Automation", description: "Intelligent RPA to handle repetitive tasks." },
      { icon: Network, iconColor: "text-cyan-500", iconBg: "bg-cyan-50 dark:bg-cyan-500/10", title: "Recommendation Engines", description: "Personalized product suggestions." },
      { icon: Bot, iconColor: "text-orange-500", iconBg: "bg-orange-50 dark:bg-orange-500/10", title: "NLP Solutions", description: "Sentiment analysis & document summarization." },
      { icon: Database, iconColor: "text-indigo-500", iconBg: "bg-indigo-50 dark:bg-indigo-500/10", title: "Data Engineering", description: "Vector DBs & pipelines for AI readiness." },
    ],
  },
  tech: {
    techs: ["OpenAI API", "LangChain", "Pinecone", "PyTorch", "TensorFlow", "HuggingFace", "LlamaIndex", "Python", "FastAPI"],
  },
  projects: {
    items: [
      { title: "Mangal Prem", category: "Full-Stack Engineering", image: "/mangal-prem-ui.png", tags: ["Next.js", "Node.js", "MongoDB"] },
      { title: "OvenCharm Bakery", category: "Full-Stack Engineering", image: "/oven.png", tags: ["Node.js", "MongoDB"] },
    ],
  },
  workflow: {
    title: "Development Workflow",
    subtitle: "From raw data to a monitored, production-ready AI system.",
    steps: [
      { num: "01", title: "Data Collection & Prep", description: "Cleaning, labeling, and vectorizing datasets." },
      { num: "02", title: "Model Fine-Tuning", description: "Training open-source models (Llama, Mistral) on your data." },
      { num: "03", title: "API Integration", description: "Connecting AI endpoints to your Web/Mobile apps." },
      { num: "04", title: "Monitoring", description: "Real-time tracking of token usage and accuracy." },
    ],
  },
};

export default function FullStackDevelopmentPage() {
  return <ServicePageLayout {...data} />;
}
