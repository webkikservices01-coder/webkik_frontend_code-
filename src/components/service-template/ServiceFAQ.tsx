import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { FAQItem } from "./types";

type Props = {
  items: FAQItem[];
};

export default function ServiceFAQ({ items }: Props) {
  return (
    <section className="py-12 md:py-16 px-4 md:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-xs md:text-sm font-bold uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
            FAQ
          </span>
          <h2 className="text-2xl md:text-4xl font-bold text-[#E30A5C] mt-2">
            Frequently Asked Questions
          </h2>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {items.map((item, i) => (
            <AccordionItem key={item.question} value={`faq-${i}`}>
              <AccordionTrigger className="text-left font-semibold text-neutral-900 dark:text-neutral-100">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="text-neutral-600 dark:text-neutral-400">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
