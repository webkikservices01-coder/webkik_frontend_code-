"use client";

import { Layers, Tablet, Sparkles, Plug } from "lucide-react";
import ServicePageLayout from "@/components/service-template/ServicePageLayout";
import type { ServicePageData } from "@/components/service-template/types";

const data: ServicePageData = {
  hero: {
    label: "Hybrid App Development",
    heading: "One App. Every Platform. Zero Compromise.",
    highlight: "Zero Compromise",
    subheading:
      "We build hybrid mobile apps that run on iOS and Android from a single codebase — cutting cost and time-to-market without cutting quality.",
    ctas: [
      { label: "Let's Build an App", href: "/contact" },
      { label: "Check Our Work", href: "/projects", variant: "outline" },
    ],
    icon: Layers,
  },
  stack: {
    label: "What We Build",
    title: "Choose Your Stack",
    subtitle: "One shared codebase, built to run smoothly across every device, platform, and screen size.",
    cards: [
      { icon: Layers, iconColor: "text-[#EA0B60]", iconBg: "bg-pink-50 dark:bg-pink-500/10", title: "Hybrid Mobile Apps", description: "Cost-effective mobile apps for iOS and Android using one shared codebase and consistent product experience." },
      { icon: Tablet, iconColor: "text-blue-500", iconBg: "bg-blue-50 dark:bg-blue-500/10", title: "Cross-Platform Apps", description: "Apps that work smoothly across phones, tablets, web views, and modern device sizes without duplicating effort." },
      { icon: Sparkles, iconColor: "text-purple-500", iconBg: "bg-purple-50 dark:bg-purple-500/10", title: "AI Mobile Tools", description: "Smart assistants, automation flows, image features, voice experiences, and app-based copilots." },
      { icon: Plug, iconColor: "text-green-500", iconBg: "bg-green-50 dark:bg-green-500/10", title: "Connected App Systems", description: "Hybrid apps integrated with secure logins, dashboards, APIs, payments, notifications, and admin panels." },
    ],
  },
  tech: {
    techs: ["React Native", "Flutter", "Expo", "Ionic", "Capacitor", "Firebase", "Supabase", "GraphQL", "REST APIs", "Redux"],
  },
  projects: {
    items: [
      { title: "My-Tie: Social & Dating App", category: "React Native", image: "/my-tie.png", tags: ["React Native", "Socket.io"] },
      { title: "Civic Eye: Smart City App", category: "Civic Tech", image: "/Desktop - 13.jpg", tags: ["React Native", "Firebase"] },
      { title: "Calmora Imports India", category: "E-commerce App", image: "/calmora.jpg", tags: ["Shopify", "Cross-Platform"], href: "https://calmora.in" },
    ],
  },
  workflow: {
    title: "Development Workflow",
    subtitle: "Systematic engineering from initial architecture through to live deployment. No surprises — just results.",
    steps: [
      { num: "01", title: "Architecture", description: "We plan the user flow, shared data layer, and API endpoints before writing code." },
      { num: "02", title: "UI/UX Design", description: "Crafting screens that look great on both iOS and Android screen sizes." },
      { num: "03", title: "Cross-Platform Coding", description: "Building one shared codebase in React Native or Flutter that ships to both app stores." },
      { num: "04", title: "App Store Launch", description: "Handling the complex submission process for Apple App Store & Google Play." },
    ],
  },
};

export default function HybridAppDevelopmentPage() {
  return <ServicePageLayout {...data} />;
}
