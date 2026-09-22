"use client";

import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { DynamicIcon, type IconName } from "lucide-react/dynamic";
import Link from "@/shims/next-link";
import { cn } from "@/lib/utils";

type Category = "development" | "design" | "marketing";

type FAQItem = {
  id: string;
  icon: IconName;
  question: string;
  answer: React.ReactNode; // Changed to ReactNode to support JSX
  category: Category;
};

export default function FAQsThree() {
  const [activeTab, setActiveTab] = useState<Category>("development");

  const faqItems: FAQItem[] = [
    // --- DEVELOPMENT (Tech & Build) ---
    {
      id: "dev-1",
      category: "development",
      icon: "smartphone",
      question: "Will my website work on mobile phones?",
      answer: (
        <>
          Yes, absolutely. We follow a 'Mobile-First' approach. Your{" "}
          <Link href="/website-development" className="text-blue-500 hover:underline">
            website
          </Link>{" "}
          will look and function perfectly on all devices—smartphones, tablets, and desktops.
        </>
      ),
    },
    {
      id: "dev-2",
      category: "development",
      icon: "shield-check",
      question: "Do I own the website and code after payment?",
      answer: (
        <>
          Yes! Once the final payment is made, you have 100% ownership of the source code,{" "}
          <Link href="/ui-ux-design" className="text-blue-500 hover:underline">
            design
          </Link>{" "}
          assets, and intellectual property. No hidden lock-ins.
        </>
      ),
    },
    {
      id: "dev-3",
      category: "development",
      icon: "code",
      question: "What technologies do you use?",
      answer: (
        <>
          We use modern, reliable tech stacks like React, Next.js, and Node.js for custom apps, and{" "}
          <Link href="/website-development" className="text-blue-500 hover:underline">
            WordPress or Shopify
          </Link>{" "}
          for e-commerce, ensuring your site is fast and secure.
        </>
      ),
    },
    {
      id: "dev-4",
      category: "development",
      icon: "edit",
      question: "Can I update the website content myself?",
      answer:
        "Yes. We build easy-to-use Admin Panels (CMS). You will be able to change text, images, and blog posts without needing to write a single line of code.",
    },
    {
      id: "dev-5",
      category: "development",
      icon: "credit-card",
      question: "Can you integrate online payment gateways?",
      answer:
        "Yes, we integrate secure payment gateways like Stripe, PayPal, Razorpay, and others so you can accept credit cards, UPI, and net banking directly on your site.",
    },
    {
      id: "dev-6",
      category: "development",
      icon: "lock",
      question: "How do you ensure website security?",
      answer: (
        <>
          We implement SSL certificates, secure authentication, firewalls, and regular backups to protect your{" "}
          <Link href="/website-development" className="text-blue-500 hover:underline">
            website
          </Link>{" "}
          and customer data from cyber threats.
        </>
      ),
    },

    // --- DESIGN (Visuals & Branding) ---
    {
      id: "des-1",
      category: "design",
      icon: "refresh-ccw",
      question: "What if I don't like the initial design?",
      answer: (
        <>
          No worries! We include specific revision rounds in our process. We value your feedback and will refine the{" "}
          <Link href="/ui-ux-design" className="text-blue-500 hover:underline">
            design
          </Link>{" "}
          until it matches your vision perfectly.
        </>
      ),
    },
    {
      id: "des-2",
      category: "design",
      icon: "layers",
      question: "Do you provide logos and branding guides?",
      answer: (
        <>
          Yes. Whether you need a simple logo refresh or a complete Brand Identity (colors, typography, guidelines), our{" "}
          <Link href="/ui-ux-design" className="text-blue-500 hover:underline">
            design
          </Link>{" "}
          team creates visuals that make your brand stand out.
        </>
      ),
    },
    {
      id: "des-3",
      category: "design",
      icon: "monitor",
      question: "Do you design for both Web and Mobile Apps?",
      answer: (
        <>
          Yes, we specialize in{" "}
          <Link href="/ui-ux-design" className="text-blue-500 hover:underline">
            UI/UX
          </Link>{" "}
          for both. We create intuitive user flows and high-fidelity prototypes (in Figma) so you can see exactly how the app will look before we code.
        </>
      ),
    },
    {
      id: "des-4",
      category: "design",
      icon: "layout",
      question: "Do you use templates or design from scratch?",
      answer:
        "We design from scratch based on your specific goals. While we can use templates if you're on a tight budget, our core expertise is creating unique, custom designs.",
    },
    {
      id: "des-5",
      category: "design",
      icon: "folder-open",
      question: "Will I get the source design files?",
      answer:
        "Yes. Upon project completion, we hand over all source files (Figma, Adobe XD, or Sketch) along with exported assets like PNGs, SVGs, and PDFs.",
    },

    // --- MARKETING (Growth & SEO) ---
    {
      id: "mkt-1",
      category: "marketing",
      icon: "trending-up",
      question: "How long until I see results from SEO?",
      answer: (
        <>
          <Link href="/seo" className="text-blue-500 hover:underline">
            SEO
          </Link>{" "}
          is a long-term strategy. While technical fixes show results quickly, ranking on the first page of Google typically takes 3 to 6 months of consistent effort.
        </>
      ),
    },
    {
      id: "mkt-2",
      category: "marketing",
      icon: "pen-tool",
      question: "Do you write the content for my website?",
      answer:
        "We offer professional copywriting services as an add-on. If you don't have content ready, our team can write SEO-friendly text that engages your customers.",
    },
    {
      id: "mkt-3",
      category: "marketing",
      icon: "share-2",
      question: "Which social media platforms do you manage?",
      answer:
        "We manage all major platforms including Instagram, LinkedIn, Facebook, and Twitter (X). We tailor the strategy based on where your specific customers are most active.",
    },
    {
      id: "mkt-4",
      category: "marketing",
      icon: "target",
      question: "Do you run paid ads (Google/Facebook)?",
      answer:
        "Yes, we manage paid ad campaigns (PPC). We handle everything from ad creative and targeting to budget management and A/B testing to maximize your ROI.",
    },
    {
      id: "mkt-5",
      category: "marketing",
      icon: "clipboard-list",
      question: "Will I get monthly performance reports?",
      answer:
        "Transparency is key. We send detailed monthly reports showing traffic, rankings, ad spend, and conversion rates so you know exactly where your money is going.",
    },
  ];

  const filteredItems = faqItems.filter((item) => item.category === activeTab);

  const tabs: { id: Category; label: string }[] = [
    { id: "development", label: "Development" },
    { id: "design", label: "Design" },
    { id: "marketing", label: "Marketing" },
  ];

  return (
    <section className="bg-transparent dark:bg-background font-sans py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-col gap-10 lg:flex-row lg:gap-16 items-start">

          {/* Left Side: Heading (Sticky on Desktop) */}
          <div className="w-full lg:w-1/3 lg:sticky lg:top-24">
            <div className="lg:pr-4 text-center lg:text-left">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#E30A5C] tracking-tight">
                Frequently Asked Questions
              </h2>
              <p className="text-neutral-600 dark:text-neutral-400 mt-4 lg:mt-6 text-sm lg:text-base leading-relaxed max-w-2xl mx-auto lg:mx-0">
                We know you have questions. Here are the most common ones we get from our clients regarding our process and services.
              </p>

              {/* Contact Support Box */}
              <div className="mt-6 lg:mt-8 p-5 lg:p-6 bg-neutral-50 dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-800 text-left">
                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400">
                  Still have doubts? <br className="hidden sm:block" />
                  Contact our{" "}
                  <Link
                    href="/contact"
                    className="text-[#E30A5C] font-bold hover:underline transition-all"
                  >
                    support team.
                  </Link>
                </p>
              </div>
            </div>
          </div>

          {/* Right Side: Tabs + Accordion */}
          <div className="w-full lg:w-2/3 mt-2 lg:mt-0">

            {/* TABS SECTION - Horizontal Scroll on Mobile, Wrap on Desktop */}
            <div className="w-full overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden mb-6 lg:mb-8 pb-2">
              <div className="flex flex-nowrap lg:flex-wrap gap-2 lg:gap-3 min-w-max lg:min-w-0">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "px-5 py-2.5 lg:px-6 lg:py-3 rounded-xl text-sm lg:text-base font-bold transition-all duration-300 border",
                      activeTab === tab.id
                        ? "bg-[#E30A5C] text-white border-[#E30A5C] shadow-lg"
                        : "bg-white dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-800"
                    )}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* ACCORDION LIST */}
            <Accordion type="single" collapsible className="w-full space-y-3 lg:space-y-4">
              {filteredItems.map((item) => (
                <AccordionItem
                  key={item.id}
                  value={item.id}
                  className="bg-white dark:bg-neutral-900 shadow-sm rounded-2xl border border-neutral-200 dark:border-neutral-800 overflow-hidden transition-all hover:shadow-md"
                >
                  <AccordionTrigger className="cursor-pointer items-center p-3 lg:px-4 lg:py-3 hover:no-underline data-[state=open]:text-[#E30A5C] transition-all group">
                    <div className="flex items-center gap-3 lg:gap-5 text-left w-full">
                      {/* Icon Box */}
                      <div className={cn(
                        "flex size-10 lg:size-12 shrink-0 items-center justify-center rounded-lg lg:rounded-xl bg-neutral-100 dark:bg-neutral-800 text-neutral-500 transition-colors duration-300",
                        "group-data-[state=open]:bg-[#E30A5C] group-data-[state=open]:text-white"
                      )}>
                        <DynamicIcon
                          name={item.icon}
                          className="size-5 lg:size-6"
                        />
                      </div>
                      {/* Question Text */}
                      <span className="text-sm sm:text-base lg:text-lg font-bold tracking-tight leading-snug">
                        {item.question}
                      </span>
                    </div>
                  </AccordionTrigger>

                  {/* Answer Content */}
                  <AccordionContent className="pb-4 lg:pb-6">
                    {/* Adjusted left padding for mobile to align text correctly under the question */}
                    <div className="pl-[3.5rem] lg:pl-[4.75rem] pr-4 lg:pr-6">
                      <p className="text-sm lg:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

          </div>
        </div>
      </div>
    </section>
  );
}