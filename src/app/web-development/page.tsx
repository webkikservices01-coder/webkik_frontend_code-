"use client";

import { Monitor, Server, Layers, Globe } from "lucide-react";
import ServicePageLayout from "@/components/service-template/ServicePageLayout";
import type { ServicePageData } from "@/components/service-template/types";

const data: ServicePageData = {
  hero: {
    label: "Website Development",
    heading: "Build Your Web Empire.",
    highlight: "Web",
    subheading:
      "From high-performance custom websites to powerful CMS solutions. We build digital products that drive growth.",
    ctas: [
      { label: "Start Your Project", href: "/contact" },
      { label: "Check Our Work", href: "/projects", variant: "outline" },
    ],
    icon: Globe,
  },
  stack: {
    title: "Choose Your Stack",
    subtitle:
      "Whether you need a blazing-fast custom website or a flexible CMS, we have the engineering depth to deliver it right.",
    cards: [
      {
        icon: Monitor,
        iconColor: "text-blue-500",
        iconBg: "bg-blue-50 dark:bg-blue-500/10",
        title: "Frontend",
        description: "Pixel-perfect, responsive UI that works on Desktop, Tablet & Mobile.",
        tags: ["React.js", "Next.js", "Tailwind", "Framer Motion"],
      },
      {
        icon: Server,
        iconColor: "text-purple-500",
        iconBg: "bg-purple-50 dark:bg-purple-500/10",
        title: "Backend",
        description: "Secure APIs, database management, and server-side logic.",
        tags: ["Node.js", "Python", "Appwrite", "MongoDB"],
      },
      {
        icon: Layers,
        iconColor: "text-pink-500",
        iconBg: "bg-pink-50 dark:bg-pink-500/10",
        title: "Full Stack",
        description: "End-to-end development handling both visual and logic layers.",
        tags: ["MERN Stack", "Next.js Fullstack", "Supabase"],
      },
    ],
  },
  tech: {
    techs: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js",
      "Node.js",
      "Appwrite",
      "MongoDB",
      "PostgreSQL",
      "Python",
      "MERN Stack",
      "Framer Motion",
    ],
  },
  projects: {
    items: [
      { title: "Mangal Prem UI", category: "Frontend", image: "/mangal-prem-ui.png", tags: ["React.js", "Next.js"] },
      { title: "Oven CRM", category: "Full Stack", image: "/oven.png", tags: ["Node.js", "MongoDB"] },
      { title: "Svan Jewellery", category: "Shopify", image: "/cms-web-2.png", tags: ["Shopify 2.0", "Liquid"] },
      { title: "Essentia Home", category: "WordPress", image: "/cms-web-1.png", tags: ["WordPress", "Elementor"] },
    ],
  },
  workflow: {
    title: "Development Workflow",
    subtitle: "Systematic engineering from initial architecture through to live deployment. No surprises — just results.",
    steps: [
      { num: "01", title: "Architecture & Planning", description: "Database schema (ERD), API endpoint mapping, auth flows, and tech stack selection based on your business needs." },
      { num: "02", title: "Backend Development", description: "Secure Node.js servers, DB connections, and API routes." },
      { num: "03", title: "Frontend Build", description: "Responsive React/Next.js interfaces and interactive UI components." },
      { num: "04", title: "Test & Deploy", description: "Rigorous testing and Vercel/AWS deployment with CI/CD." },
    ],
  },
};

export default function WebDevelopmentPage() {
  return <ServicePageLayout {...data} />;
}
