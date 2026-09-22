"use client";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import HeroNavbar from "@/components/HeroNavbar";
import Footer from "@/components/Footer";
import { useTheme } from "next-themes";
import ContactPageForm from "@/components/ContactPageForm";
import GoogleReviewsSection from "@/components/GoogleReviewsSection";
import { usePageH1 } from "@/seo/usePageH1";

export default function ContactPage() {
  const h1 = usePageH1();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <main className="relative overflow-hidden">
      <HeroNavbar />

      <div
        aria-hidden
        className={`fixed inset-0 ${
          isDark ? "opacity-[0.07]" : "opacity-[0.03]"
        } pointer-events-none z-[-1]`}
        style={{
          backgroundImage: `linear-gradient(${
            isDark ? "#fff" : "#000"
          } 1px, transparent 1px), linear-gradient(90deg, ${
            isDark ? "#fff" : "#000"
          } 1px, transparent 1px)`,
          backgroundSize: "10px 10px",
          backgroundPosition: "top left",
          transition: "background-position 0.1s ease-out",
        }}
      />

      <div className="absolute inset-0 grid grid-cols-12 grid-rows-6 pointer-events-none -z-10">
        <div className="col-start-3 row-span-full w-[1px] h-full bg-neutral-800 dark:bg-neutral-200 opacity-30 hidden md:block" />
        <div className="col-start-11 row-span-full w-[1px] h-full bg-neutral-800 dark:bg-neutral-200 opacity-30 hidden md:block" />
      </div>

      <section className="relative z-10 container mx-auto max-w-3xl px-4 pt-32 pb-16 md:pb-24">
        <header className="mb-8 text-center">
          <span className="inline-flex items-center rounded-full border px-3 py-1 text-sm text-muted-foreground">
            Contact
          </span>
          <h1 className="mt-4 text-balance text-4xl font-bold tracking-tight md:text-5xl">
            {h1?.text ?? "Contact Webkik"}
          </h1>
          <p className="mt-3 text-xl font-semibold">Let’s talk about your project</p>
          <p className="mt-3 text-pretty text-muted-foreground">
            Tell us a bit about your goals and timeline. We’ll get back within 1
            business day.
          </p>
        </header>

        <ContactPageForm />
      </section>

      <GoogleReviewsSection />

      <Footer />
    </main>
  );
}
