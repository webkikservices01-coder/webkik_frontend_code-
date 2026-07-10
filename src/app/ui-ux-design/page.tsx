"use client";

import { LayoutGrid, Type, Palette as PaletteIcon } from "lucide-react";
import ServicePageLayout from "@/components/service-template/ServicePageLayout";
import type { ServicePageData } from "@/components/service-template/types";

const data: ServicePageData = {
  hero: {
    label: "UI / UX Design",
    heading: "Design that Moves People",
    highlight: "Moves People",
    subheading:
      "We create visually stunning, user-friendly websites that not only look amazing but also drive results.",
    ctas: [
      { label: "Start your project", href: "/contact" },
      { label: "View our work", href: "/projects", variant: "outline" },
    ],
    icon: PaletteIcon,
  },
  stack: {
    title: "Our Design System",
    subtitle: "A consistent, reusable design language that scales across every screen and product.",
    cards: [
      { icon: LayoutGrid, iconColor: "text-blue-500", iconBg: "bg-blue-50 dark:bg-blue-500/10", title: "Component Library", description: "A massive set of reusable elements like Buttons, Inputs, and Cards. Developed once, used everywhere." },
      { icon: Type, iconColor: "text-purple-500", iconBg: "bg-purple-50 dark:bg-purple-500/10", title: "Typography", description: "Global font scales and line-heights.", tags: ["Inter / Sans"] },
      { icon: PaletteIcon, iconColor: "text-[#EA0B60]", iconBg: "bg-pink-50 dark:bg-pink-500/10", title: "Color Palette", description: "Semantic interactive states.", tags: ["#EA0B60", "neutral-900", "neutral-100"] },
    ],
  },
  tech: {
    techs: ["Figma", "Framer", "Material UI", "React", "Tailwind", "Next.js"],
  },
  projects: {
    items: [
      { title: "Krish's Indian Bistro", category: "Restaurant UI", image: "/krish-bistro-uiux.png", tags: ["Figma", "Mobile App Design"] },
      { title: "House of Rings", category: "Jewelry UI", image: "/house-of-ring-uiux.png", tags: ["Figma", "UI/UX Design"] },
      { title: "Evolved Hair Transplant", category: "Healthcare UI", image: "/evoled-uiux.png", tags: ["Figma", "Mobile App Design"] },
      { title: "Civic Eye", category: "Civic UI", image: "/civic-uiux.png", tags: ["Figma", "UI/UX Design"] },
      { title: "Forman", category: "Fashion UI", image: "/forman-uiux.png", tags: ["Figma", "UI/UX Design"] },
      { title: "Rosepetal Home Furnishing", category: "Furniture UI", image: "/rosepetal-uiux.png", tags: ["Figma", "Mobile App Design"] },
    ],
  },
  workflow: {
    title: "Design Process",
    subtitle: "From research to a pixel-perfect, tested prototype.",
    steps: [
      { num: "01", title: "Discovery", description: "Research into your users, competitors, and business goals." },
      { num: "02", title: "Wireframe", description: "Structuring layouts and user flows before any visual design." },
      { num: "03", title: "Design", description: "Crafting the visuals — color, type, imagery, and interaction states." },
      { num: "04", title: "Prototype", description: "Clickable prototypes tested with real users before handoff." },
    ],
  },
};

export default function UiUxDesignPage() {
  return <ServicePageLayout {...data} />;
}
