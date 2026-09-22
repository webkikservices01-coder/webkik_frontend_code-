"use client";
import ProjectCard from "@/components/project-card";
import { useTheme } from "next-themes";
import ContactSection from "../components/contact-section";
import ReviewSectionNew from "./Review";
import FAQsThree from "@/components/faqs-3";
import HeroSection from "@/components/hero";
import FeaturesSection from "@/components/Feature";
import WhoWeAre from "@/components/whoAreWe";
import Footer from "@/components/Footer";
import Progressive from "@/lib/progressive";

export default function Page() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <main className="relative overflow-hidden">
      {/* Background Grid */}
      <div
        className={`fixed inset-0 opacity-[0.03] ${
          isDark ? "opacity-[0.07]" : "opacity-[0.03]"
        } pointer-events-none z-[-1]`}
        style={{
          backgroundImage: `linear-gradient(${
            isDark ? "#fff" : "#000"
          } 1px, transparent 1px), linear-gradient(90deg, ${
            isDark ? "#fff" : "#000"
          } 1px, transparent 1px)`,
          backgroundSize: "10px 10px",
          transition: "background-position 0.1s ease-out",
        }}
      />

      <div className="absolute inset-0 grid grid-cols-12 grid-rows-6 pointer-events-none -z-10">
        <div className="col-start-3 row-span-full w-[1px] h-full bg-neutral-800 dark:bg-neutral-200 opacity-30 hidden md:block"></div>
        <div className="col-start-11 row-span-full w-[1px] h-full bg-neutral-800 dark:bg-neutral-200 opacity-30 hidden md:block"></div>
      </div>

      <HeroSection />
      <div className="[&>*]:py-6 md:[&>*]:py-8 mb-10 md:mb-14">
        <Progressive minHeight={700}><WhoWeAre /></Progressive>
        <Progressive minHeight={700}><ProjectCard /></Progressive>
        <Progressive minHeight={500}><ReviewSectionNew /></Progressive>
        <Progressive minHeight={700}><ContactSection /></Progressive>
        <Progressive minHeight={600}><FAQsThree /></Progressive>
      </div>
      
      <Progressive minHeight={400}><Footer /></Progressive>
    </main>
  );
}