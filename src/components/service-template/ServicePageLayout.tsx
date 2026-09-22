"use client";

import HeroNavbar from "@/components/HeroNavbar";
import ContactSection from "@/components/contact-section";
import ReviewsSection from "@/components/ReviewSection";
import Footer from "@/components/Footer";

import ServiceHero from "./ServiceHero";
import ImpactsBar from "./ImpactsBar";
import StackCards from "./StackCards";
import TechMarquee from "./TechMarquee";
import RecentProjects from "./RecentProjects";
import WorkflowSteps from "./WorkflowSteps";
import PowerOfIntegrations from "./PowerOfIntegrations";
import CTABanner from "./CTABanner";
import ServiceFAQ from "./ServiceFAQ";
import type { ServicePageData } from "./types";
import { usePageH1 } from "@/seo/usePageH1";
import Progressive from "@/lib/progressive";

export default function ServicePageLayout({ hero, stack, tech, projects, workflow, faq }: ServicePageData) {
  // The H1 (and its highlighted keyword) is managed centrally in src/seo/page-copy.json
  const h1 = usePageH1();
  if (h1) hero = { ...hero, heading: h1.text, highlight: h1.highlight };

  return (
    <main className="relative overflow-hidden">
      <HeroNavbar />
      <ServiceHero {...hero} />
      <Progressive minHeight={200}><ImpactsBar /></Progressive>
      <Progressive minHeight={600}><StackCards {...stack} /></Progressive>
      <Progressive minHeight={200}><TechMarquee {...tech} /></Progressive>
      <Progressive minHeight={600}><RecentProjects {...projects} /></Progressive>
      <Progressive minHeight={500}><WorkflowSteps {...workflow} /></Progressive>
      <Progressive minHeight={400}><PowerOfIntegrations /></Progressive>
      <Progressive minHeight={300}><CTABanner /></Progressive>
      <Progressive minHeight={700}><ContactSection /></Progressive>
      <Progressive minHeight={500}><ReviewsSection /></Progressive>
      {faq && faq.length > 0 && <Progressive minHeight={400}><ServiceFAQ items={faq} /></Progressive>}
      <Progressive minHeight={400}><Footer /></Progressive>
    </main>
  );
}
