"use client";

import { Video, Clapperboard, Music, SlidersHorizontal, Captions, Languages, Users } from "lucide-react";
import ServicePageLayout from "@/components/service-template/ServicePageLayout";
import type { ServicePageData } from "@/components/service-template/types";

const data: ServicePageData = {
  hero: {
    label: "AI Powered Video",
    heading: "Turn Ideas Into Cinematic Video In Minutes.",
    highlight: "Cinematic Video",
    subheading:
      "Describe a shot, pick a style, and let the engine handle storyboarding, voiceover, music, and editing — cinema-grade video without a production crew.",
    ctas: [
      { label: "Let's Build a Video", href: "/contact" },
      { label: "Check Our Work", href: "/projects", variant: "outline" },
    ],
    icon: Video,
  },
  stack: {
    label: "Features",
    title: "Everything You Need To Ship Video",
    subtitle: "From prompt to final cut, rendered in minutes.",
    cards: [
      { icon: Clapperboard, iconColor: "text-[#EA0B60]", iconBg: "bg-pink-50 dark:bg-pink-500/10", title: "Scene-Aware Generation", description: "Write a prompt or upload a script — the AI parses your intent into structured scenes and shots." },
      { icon: Music, iconColor: "text-blue-500", iconBg: "bg-blue-50 dark:bg-blue-500/10", title: "AI Soundtrack & Voice", description: "Original music and natural voiceover generated in 50+ languages." },
      { icon: SlidersHorizontal, iconColor: "text-purple-500", iconBg: "bg-purple-50 dark:bg-purple-500/10", title: "Real-Time Editor", description: "Drag clips, swap shots, and regenerate any frame in seconds." },
      { icon: Captions, iconColor: "text-green-500", iconBg: "bg-green-50 dark:bg-green-500/10", title: "Auto Captions", description: "Word-perfect subtitles styled to your brand, exported as SRT or burned in." },
      { icon: Languages, iconColor: "text-orange-500", iconBg: "bg-orange-50 dark:bg-orange-500/10", title: "One-Click Translate", description: "Dub a video into any language while preserving the original voice." },
      { icon: Users, iconColor: "text-cyan-500", iconBg: "bg-cyan-50 dark:bg-cyan-500/10", title: "Team Workspaces", description: "Comment, version, and approve videos with your whole team." },
    ],
  },
  tech: {
    techs: ["OpenAI Sora", "Runway ML", "ElevenLabs", "Pika Labs", "FFmpeg", "Supabase"],
  },
  projects: {
    items: [
      { title: "My-Tie: Social & Dating App", category: "App Demo Video", image: "/my-tie.png", tags: ["Mobile", "Motion"] },
      { title: "Evolved Hair Restoration App", category: "App Demo Video", image: "/evol-ui-ux.jpeg", tags: ["Healthcare", "Motion"] },
      { title: "Civic Eye: Smart City App", category: "App Demo Video", image: "/Desktop - 13.jpg", tags: ["Civic Tech", "Motion"] },
    ],
  },
  workflow: {
    title: "Video Creation Process",
    subtitle: "Systematic engineering from initial architecture through to live deployment. No surprises — just results.",
    steps: [
      { num: "01", title: "Describe", description: "Write a prompt or upload a script. The AI parses your intent into scenes." },
      { num: "02", title: "Style", description: "Choose a visual look, aspect ratio, and pacing. Customize with reference images." },
      { num: "03", title: "Generate", description: "Our engine renders shots, voiceover, captions, and a synced soundtrack." },
      { num: "04", title: "Refine & Export", description: "Tweak any clip in the editor, then export in 4K to anywhere." },
    ],
  },
};

export default function AiVideoGenerationPage() {
  return <ServicePageLayout {...data} />;
}
