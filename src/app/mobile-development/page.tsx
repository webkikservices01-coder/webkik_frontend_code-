"use client";

import { Layers, Smartphone } from "lucide-react";
import ServicePageLayout from "@/components/service-template/ServicePageLayout";
import type { ServicePageData } from "@/components/service-template/types";

const data: ServicePageData = {
  hero: {
    label: "Mobile Development",
    heading: "Your Idea, In Everyone's Pocket.",
    highlight: "Everyone's Pocket",
    subheading:
      "We build iOS and Android apps that users love. Whether you need a custom powerhouse or a quick store integration.",
    ctas: [
      { label: "Let's Build an App", href: "/contact" },
      { label: "Check Our Work", href: "/projects", variant: "outline" },
    ],
    icon: Smartphone,
  },
  stack: {
    title: "Choose Your Stack",
    subtitle: "Whether you need a blazing-fast custom website or a flexible CMS, we have the engineering depth to deliver it right.",
    cards: [
      {
        icon: Layers,
        iconColor: "text-[#E30A5C]",
        iconBg: "bg-pink-50 dark:bg-pink-500/10",
        title: "Hybrid App",
        description: "One shared codebase wrapped in a native container, built for speed of delivery.",
        tags: ["Single Codebase", "Native Container", "Access to Device Hardware", "Offline Functionality", "Rapid Updates"],
      },
      {
        icon: Smartphone,
        iconColor: "text-blue-500",
        iconBg: "bg-blue-50 dark:bg-blue-500/10",
        title: "Native App",
        description: "Platform-specific code built for maximum performance and a standardized feel.",
        tags: ["Platform-Specific Languages", "Direct Hardware Access", "Optimized Performance", "Offline Functionality", "Standardized UI/UX"],
      },
    ],
  },
  tech: {
    techs: ["React Native", "Expo", "Flutter", "Swift (iOS)", "Kotlin (Android)", "Firebase", "Supabase", "Redux", "Realm DB", "Xcode", "Android Studio"],
  },
  projects: {
    items: [
      { title: "My-Tie: Social & Dating App", category: "React Native", image: "/my-tie.png", tags: ["React Native", "Socket.io"] },
      { title: "Civic Eye: Smart City App", category: "Civic Tech", image: "/Desktop - 13.jpg", tags: ["React Native", "Firebase"] },
      { title: "Evolved Hair Restoration App", category: "Healthcare App", image: "/evol-ui-ux.jpeg", tags: ["Next.js", "Framer Motion"] },
      { title: "Calmora Imports India", category: "E-commerce App", image: "/calmora.jpg", tags: ["Shopify", "Mobile Commerce"], href: "https://calmora.in" },
    ],
  },
  workflow: {
    title: "Development Workflow",
    subtitle: "Systematic engineering from initial architecture through to live deployment. No surprises — just results.",
    steps: [
      { num: "01", title: "Architecture", description: "We plan the user flow, database structure, and API endpoints before writing code." },
      { num: "02", title: "UI/UX Design", description: "Crafting screens that look great on both iOS and Android screen sizes." },
      { num: "03", title: "Native Coding", description: "Developing robust code using React Native or Flutter for cross-platform power." },
      { num: "04", title: "App Store Launch", description: "Handling the complex submission process for Apple App Store & Google Play." },
    ],
  },
};

export default function MobileDevelopmentPage() {
  return <ServicePageLayout {...data} />;
}
