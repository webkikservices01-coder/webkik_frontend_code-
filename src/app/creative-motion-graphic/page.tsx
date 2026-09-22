"use client";

import { Zap, Clapperboard, Film, MousePointer2 } from "lucide-react";
import ServicePageLayout from "@/components/service-template/ServicePageLayout";
import type { ServicePageData } from "@/components/service-template/types";

const data: ServicePageData = {
  hero: {
    label: "Creative & Motion Graphics",
    heading: "Visuals That Move People.",
    highlight: "Move People",
    subheading:
      "Static is boring. We bring your brand to life with high-impact motion graphics, creative social assets, and flawless photo editing.",
    ctas: [
      { label: "Get Creative", href: "/contact" },
      { label: "View Portfolio", href: "/projects", variant: "outline" },
    ],
    icon: Clapperboard,
  },
  stack: {
    label: "What We Build",
    title: "Motion & Animation",
    subtitle: "From punchy logo reveals to full explainer videos and UI micro-interactions.",
    cards: [
      { icon: Zap, iconColor: "text-yellow-500", iconBg: "bg-yellow-50 dark:bg-yellow-500/10", title: "Logo Reveals", description: "Short, punchy intro animations.", tags: ["Intros", "Outros"] },
      { icon: Clapperboard, iconColor: "text-[#E30A5C]", iconBg: "bg-pink-50 dark:bg-pink-500/10", title: "Explainer Videos", description: "Simplify ideas with 2D motion.", tags: ["Storytelling", "Edu"] },
      { icon: Film, iconColor: "text-blue-500", iconBg: "bg-blue-50 dark:bg-blue-500/10", title: "Social Reels", description: "Fast-paced for Insta & YT Shorts.", tags: ["Vertical", "Trendy"] },
      { icon: MousePointer2, iconColor: "text-purple-500", iconBg: "bg-purple-50 dark:bg-purple-500/10", title: "UI Interaction", description: "Lottie animations for web/apps.", tags: ["Micro-interaction", "JSON"] },
    ],
  },
  tech: {
    techs: ["After Effects", "Premiere Pro", "Photoshop", "Lottie", "Cinema 4D", "Illustrator"],
  },
  projects: {
    items: [
      { title: "Fashion Collection", category: "Motion Graphic", image: "/banner 4.jpg" },
      { title: "Product Promo", category: "Motion Design", image: "/banner 3.jpg" },
      { title: "Event Teaser", category: "Graphic", image: "/cardle ceremony invitation.jpg" },
    ],
  },
  workflow: {
    title: "Development Workflow",
    subtitle: "Custom keyframing and vector-based assets, delivered at 60fps smoothness.",
    steps: [
      { num: "01", title: "Concept & Storyboard", description: "We script the idea and storyboard every key scene before animating." },
      { num: "02", title: "Asset Design", description: "Vector-based illustrations and brand-matched visual assets are built." },
      { num: "03", title: "Animation & Keyframing", description: "Custom keyframing brings every asset to life at smooth 60fps." },
      { num: "04", title: "Render & Delivery", description: "Final renders delivered in every format your platform needs." },
    ],
  },
};

export default function CreativeMotionGraphicPage() {
  return <ServicePageLayout {...data} />;
}
