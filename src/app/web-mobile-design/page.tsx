"use client";

import { Monitor, Smartphone, PenTool } from "lucide-react";
import ServicePageLayout from "@/components/service-template/ServicePageLayout";
import type { ServicePageData } from "@/components/service-template/types";

const data: ServicePageData = {
  hero: {
    label: "Web & App Design Agency",
    heading: "Crafting Digital Masterpieces.",
    highlight: "Digital Masterpieces",
    subheading:
      "We utilize Apple's HIG and Material Design principles to create interfaces that users love to touch.",
    ctas: [
      { label: "Start Project", href: "/contact" },
      { label: "View Portfolio", href: "/projects", variant: "outline" },
    ],
    icon: Monitor,
  },
  stack: {
    label: "Spotlight Services",
    title: "Choose Your Stack",
    subtitle: "Web, mobile, and brand identity — designed as one cohesive system.",
    cards: [
      { icon: Monitor, iconColor: "text-[#EA0B53]", iconBg: "bg-pink-50 dark:bg-pink-500/10", title: "Web Design", description: "Immersive web interfaces. From SaaS dashboards to high-converting landing pages.", tags: ["Responsive Layouts", "SaaS Dashboards"] },
      { icon: Smartphone, iconColor: "text-blue-500", iconBg: "bg-blue-50 dark:bg-blue-500/10", title: "Mobile Apps", description: "Designing for the thumb zone. Following iOS (HIG) and Material Design 3 guidelines.", tags: ["iOS & Android", "Gestures & Motion"] },
      { icon: PenTool, iconColor: "text-purple-500", iconBg: "bg-purple-50 dark:bg-purple-500/10", title: "Brand Identity", description: "We craft the soul of your business. Logos, colors, and voices that resonate.", tags: ["Logo Design", "Visual Guidelines"] },
    ],
  },
  tech: {
    techs: ["Figma", "Adobe XD", "Sketch", "Photoshop", "Illustrator", "After Effects", "Spline 3D", "Framer"],
  },
  projects: {
    items: [
      { title: "House of Rings", category: "Jewelry UI", image: "/house-of-ring-uiux.png", tags: ["Figma", "UI/UX Design"] },
      { title: "My-Tie: Social & Dating App", category: "Mobile App", image: "/my-tie.png", tags: ["React Native"] },
      { title: "Forman", category: "Fashion UI", image: "/forman-uiux.png", tags: ["Figma", "UI/UX Design"] },
    ],
  },
  workflow: {
    title: "Development Workflow",
    subtitle: "From research to a clickable, tested prototype.",
    steps: [
      { num: "01", title: "Discovery", description: "Research into your users, competitors, and business goals." },
      { num: "02", title: "Wireframe", description: "Structuring layouts and user flows before any visual design." },
      { num: "03", title: "Design", description: "Crafting the visuals — color, type, imagery, and interaction states." },
      { num: "04", title: "Prototype", description: "Clickable prototypes tested with real users before handoff." },
    ],
  },
};

export default function WebMobileDesignPage() {
  return <ServicePageLayout {...data} />;
}
