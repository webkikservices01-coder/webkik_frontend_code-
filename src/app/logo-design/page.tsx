"use client";

import { Pencil, Grid3X3, Palette, FileCode } from "lucide-react";
import ServicePageLayout from "@/components/service-template/ServicePageLayout";
import type { ServicePageData } from "@/components/service-template/types";

const data: ServicePageData = {
  hero: {
    label: "Logo Design",
    heading: "Crafting The Face Of Your Business.",
    highlight: "Face Of Your Business",
    subheading:
      "We design logos that are simple, memorable, and timeless. A visual mark that tells your story without saying a word.",
    ctas: [
      { label: "Create My Logo", href: "/contact" },
      { label: "View Gallery", href: "/projects", variant: "outline" },
    ],
    icon: Pencil,
  },
  stack: {
    label: "Logo Styles",
    title: "Choose Your Style",
    subtitle: "From minimalist marks to detailed mascots — we design in the style that fits your brand.",
    cards: [
      { icon: Pencil, iconColor: "text-blue-500", iconBg: "bg-blue-50 dark:bg-blue-500/10", title: "Minimalist", description: "Clean, simple marks that scale perfectly at any size." },
      { icon: Grid3X3, iconColor: "text-purple-500", iconBg: "bg-purple-50 dark:bg-purple-500/10", title: "Abstract & 3D", description: "Geometric and isometric marks with a modern feel." },
      { icon: Palette, iconColor: "text-[#EA0B60]", iconBg: "bg-pink-50 dark:bg-pink-500/10", title: "Wordmark", description: "Typography-led logos that build brand recall." },
      { icon: FileCode, iconColor: "text-green-500", iconBg: "bg-green-50 dark:bg-green-500/10", title: "Mascot & Vintage", description: "Character-driven and retro-inspired logo designs." },
    ],
  },
  tech: {
    techs: ["Adobe Illustrator", "Figma", "Procreate", "Adobe Photoshop"],
  },
  projects: {
    items: [
      { title: "My Tie", category: "Icon Logo", image: "/my-tie.png" },
      { title: "Citiglass", category: "Abstract Logo", image: "/citiglass.jpeg" },
      { title: "Wisdom", category: "Branding Logo", image: "/wisdom.jpeg" },
      { title: "Manmayi India", category: "Wordmark Logo", image: "/manmayi-india.jpeg" },
    ],
  },
  workflow: {
    title: "Development Workflow",
    subtitle: "From raw sketches to a final, delivery-ready logo suite.",
    steps: [
      { num: "01", title: "Sketching", description: "We start with pencil and paper, exploring raw ideas and concepts freely." },
      { num: "02", title: "Vectorizing", description: "Selected concepts are digitized using precision grids and golden ratio rules." },
      { num: "03", title: "Refining", description: "We test color variations, typography pairings, and scalability on small screens." },
      { num: "04", title: "Delivery", description: "You get the final logo in every format imaginable for print and web." },
    ],
  },
  faq: [
    { question: "What files do I get?", answer: "We provide high-res JPG, PNG (Transparent), PDF, and fully editable source files (AI/EPS) so you can print it on a billboard or a business card." },
    { question: "Do I own the copyright?", answer: "Yes. Upon final payment, full intellectual property rights are transferred to you. We just reserve the right to display it in our portfolio." },
    { question: "How does the revision process work?", answer: "We design initial concepts based on your brief. You pick one, and we refine it (colors, fonts, layout) until you are 100% happy." },
  ],
};

export default function LogoDesignPage() {
  return <ServicePageLayout {...data} />;
}
