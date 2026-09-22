import type { FAQItem } from "@/components/service-template/types";

// Service-page FAQs. Kept here (not inside each page) so the same list feeds both the
// visible FAQ accordion and the FAQPage JSON-LD built in src/seo/meta.ts.

export const brandingFaq: FAQItem[] = [
  { question: "What is included in a Brand Identity package?", answer: "Our standard package includes a primary logo, secondary marks, color palette, typography system, and a comprehensive brand guideline book. We can also include stationery and social media kits." },
  { question: "How long does the branding process take?", answer: "Typically, a full brand identity project takes 2-4 weeks. This allows time for research, concept development, and refinements to ensure everything is perfect." },
  { question: "Do you provide source files?", answer: "Absolutely. You will receive all final files in AI, EPS, PDF, PNG, and SVG formats, ensuring your logo looks crisp on everything from a business card to a billboard." },
  { question: "Can you rebrand an existing company?", answer: "Yes! We specialize in rebranding. We analyze what's working, what isn't, and modernize your visual identity while keeping your core values intact." },
];

export const logoDesignFaq: FAQItem[] = [
  { question: "What files do I get?", answer: "We provide high-res JPG, PNG (Transparent), PDF, and fully editable source files (AI/EPS) so you can print it on a billboard or a business card." },
  { question: "Do I own the copyright?", answer: "Yes. Upon final payment, full intellectual property rights are transferred to you. We just reserve the right to display it in our portfolio." },
  { question: "How does the revision process work?", answer: "We design initial concepts based on your brief. You pick one, and we refine it (colors, fonts, layout) until you are 100% happy." },
];

export const seoFaq: FAQItem[] = [
  { question: "How long does it take to see results?", answer: "SEO is a long-term game. Typically, you start seeing movement in 3 months, with significant traffic growth happening between months 6-12. We focus on 'Quick Win' keywords first to get you early traction." },
  { question: "Do you guarantee #1 rankings?", answer: "No agency can ethically guarantee #1 rankings because Google's algorithm changes daily. However, we guarantee a proven process that has ranked 50+ clients on the first page." },
  { question: "What makes you different from cheap SEO agencies?", answer: "Cheap agencies use spammy links that get you penalized. We build 'White Hat' authority assets, high-quality content, and technical perfection that withstands algorithm updates." },
  { question: "Do I need to sign a long-term contract?", answer: "We recommend a 6-month commitment to see real ROI, as SEO has a compounding effect. Stopping early kills the momentum we build." },
];
