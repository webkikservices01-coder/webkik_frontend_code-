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

export default function ServicePageLayout({ hero, stack, tech, projects, workflow, faq }: ServicePageData) {
  return (
    <main className="relative overflow-hidden">
      <HeroNavbar />
      <ServiceHero {...hero} />
      <ImpactsBar />
      <StackCards {...stack} />
      <TechMarquee {...tech} />
      <RecentProjects {...projects} />
      <WorkflowSteps {...workflow} />
      <PowerOfIntegrations />
      <CTABanner />
      <ContactSection />
      <ReviewsSection />
      {faq && faq.length > 0 && <ServiceFAQ items={faq} />}
      <Footer />
    </main>
  );
}
