"use client";

import { Wand2, Palette, Shuffle, Zap, FileImage, BadgeCheck, Plug } from "lucide-react";
import ServicePageLayout from "@/components/service-template/ServicePageLayout";
import type { ServicePageData } from "@/components/service-template/types";

const data: ServicePageData = {
  hero: {
    label: "AI Powered Illustrations",
    heading: "Where Artistry Meets the Algorithm.",
    highlight: "Algorithm",
    subheading:
      "We direct diffusion models, latent samplers, and image-to-image pipelines to produce original illustrations and video — a new creative medium, not a shortcut.",
    ctas: [
      { label: "Let's Create", href: "/contact" },
      { label: "Check Our Work", href: "/projects", variant: "outline" },
    ],
    icon: Wand2,
  },
  stack: {
    label: "Capabilities",
    title: "Everything You Need To Ship Visual Work",
    subtitle: "From concept to final cut, at production scale.",
    cards: [
      { icon: Palette, iconColor: "text-[#EA0B60]", iconBg: "bg-pink-50 dark:bg-pink-500/10", title: "Custom Style Tuning", description: "Train the model on your brand's visual language for consistent output across every asset." },
      { icon: Shuffle, iconColor: "text-blue-500", iconBg: "bg-blue-50 dark:bg-blue-500/10", title: "Unlimited Variations", description: "Generate dozens of compositions per concept — explore directions without committing." },
      { icon: Zap, iconColor: "text-yellow-500", iconBg: "bg-yellow-50 dark:bg-yellow-500/10", title: "Rapid Turnaround", description: "Concepts in hours, finals in days. Compress weeks of illustration work into a single sprint." },
      { icon: FileImage, iconColor: "text-purple-500", iconBg: "bg-purple-50 dark:bg-purple-500/10", title: "Production-Ready Files", description: "Vector, raster, transparent, animated. Delivered in formats your team actually uses." },
      { icon: BadgeCheck, iconColor: "text-green-500", iconBg: "bg-green-50 dark:bg-green-500/10", title: "Commercial Licensing", description: "Full ownership and usage rights. No watermarks, no surprises, no attribution required." },
      { icon: Plug, iconColor: "text-cyan-500", iconBg: "bg-cyan-50 dark:bg-cyan-500/10", title: "Pipeline Integration", description: "API access and Figma plugins to embed generation directly inside your workflow." },
    ],
  },
  tech: {
    techs: ["Midjourney", "Stable Diffusion", "Runway ML", "Adobe Firefly", "ComfyUI", "Figma", "After Effects", "OpenAI Sora"],
  },
  projects: {
    items: [
      { title: "House of Rings", category: "Logo & Branding", image: "/house-of-ring-uiux.png", tags: ["Branding", "Illustration"], href: "https://www.behance.net/gallery/244354405/House-of-Rings-Branding" },
      { title: "Krish's Indian Bistro", category: "Brand & UI/UX", image: "/krish-bistro-uiux.png", tags: ["Branding", "Visual Design"] },
      { title: "Rosepetal Home Furnishing", category: "Brand & UI/UX", image: "/rosepetal-uiux.png", tags: ["Branding", "Visual Design"] },
    ],
  },
  workflow: {
    title: "Illustration Creation Process",
    subtitle: "Systematic engineering from initial concept through to final delivery. No surprises — just results.",
    steps: [
      { num: "01", title: "Brief & Ideation", description: "Share your concept, references, and constraints. We translate intent into a structured creative brief the model can reason about." },
      { num: "02", title: "Prompt Engineering", description: "Our team crafts layered prompts, style anchors, and negative parameters to steer the model toward your visual signature." },
      { num: "03", title: "Multi-Pass Generation", description: "Diffusion models render dozens of candidates. We curate the strongest compositions and refine them through iterative passes." },
      { num: "04", title: "Human Polish", description: "Designers retouch, recompose, and fix details by hand — typography, anatomy, lighting — until the asset is production-ready." },
      { num: "05", title: "Final Compilation", description: "Export at any resolution, in any format. Source files, variations, and a usage license, ready to drop into your pipeline." },
    ],
  },
};

export default function AiVideoIllustrationsPage() {
  return <ServicePageLayout {...data} />;
}
