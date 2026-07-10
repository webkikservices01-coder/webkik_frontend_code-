"use client";

import { Zap, Fingerprint, Wifi, RefreshCw, Rocket, Layout, Smartphone } from "lucide-react";
import ServicePageLayout from "@/components/service-template/ServicePageLayout";
import type { ServicePageData } from "@/components/service-template/types";

const data: ServicePageData = {
  hero: {
    label: "Native App Development",
    heading: "We Build Native Mobile Apps That Feel Fast, Polished, and Ready to Scale.",
    highlight: "Fast, Polished, and Ready to Scale",
    subheading:
      "We build iOS and Android apps that users love. Whether you need a custom powerhouse or a quick store integration.",
    ctas: [
      { label: "Let's Build an App", href: "/contact" },
      { label: "Check Our Work", href: "/projects", variant: "outline" },
    ],
    icon: Smartphone,
  },
  stack: {
    label: "What We Build",
    title: "Choose Your Stack",
    subtitle: "Whether you need a custom-built powerhouse or a quick CMS-to-app integration, we've got the right approach.",
    tabs: [
      {
        id: "custom",
        label: "Custom Native Apps",
        cards: [
          { icon: Zap, iconColor: "text-yellow-500", iconBg: "bg-yellow-50 dark:bg-yellow-500/10", title: "Native Performance", description: "Smooth 60fps animations and instant load times." },
          { icon: Fingerprint, iconColor: "text-blue-500", iconBg: "bg-blue-50 dark:bg-blue-500/10", title: "Device Features", description: "Access Camera, GPS, Bluetooth, and Biometrics." },
          { icon: Wifi, iconColor: "text-green-500", iconBg: "bg-green-50 dark:bg-green-500/10", title: "Offline Mode", description: "Apps that work perfectly even without internet." },
        ],
      },
      {
        id: "cms",
        label: "CMS To App",
        cards: [
          { icon: RefreshCw, iconColor: "text-green-500", iconBg: "bg-green-50 dark:bg-green-500/10", title: "Real-Time Sync", description: "Products and content update automatically from your website." },
          { icon: Rocket, iconColor: "text-[#EA0B60]", iconBg: "bg-pink-50 dark:bg-pink-500/10", title: "Push Notifications", description: "Send alerts for offers and new posts directly to users." },
          { icon: Layout, iconColor: "text-purple-500", iconBg: "bg-purple-50 dark:bg-purple-500/10", title: "Brand Customization", description: "Your logo, your colors, your layout. Fully branded experience." },
        ],
      },
    ],
  },
  tech: {
    techs: ["React Native", "Expo", "Flutter", "Swift (iOS)", "Kotlin (Android)", "Firebase", "Supabase", "Redux", "Realm DB", "Xcode", "Android Studio"],
  },
  projects: {
    items: [
      { title: "My-Tie: Social & Dating App", category: "React Native", image: "/my-tie.png", tags: ["React Native", "Socket.io"] },
      { title: "Evolved Hair Restoration App", category: "Healthcare App", image: "/evol-ui-ux.jpeg", tags: ["Next.js", "Framer Motion"] },
      { title: "Civic Eye: Smart City App", category: "Civic Tech", image: "/Desktop - 13.jpg", tags: ["React Native", "Firebase"] },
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

export default function NativeAppDevelopmentPage() {
  return <ServicePageLayout {...data} />;
}
