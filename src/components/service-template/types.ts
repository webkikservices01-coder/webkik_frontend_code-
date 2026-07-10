import type { LucideIcon } from "lucide-react";

export type ServiceCTA = {
  label: string;
  href: string;
  variant?: "primary" | "outline";
};

export type StackCard = {
  icon: LucideIcon;
  iconColor?: string;
  iconBg?: string;
  title: string;
  description: string;
  tags?: string[];
};

export type StackTab = {
  id: string;
  label: string;
  cards: StackCard[];
};

export type WorkflowStep = {
  num: string;
  title: string;
  description: string;
};

export type ProjectItem = {
  title: string;
  category: string;
  image: string;
  tags?: string[];
  href?: string;
};

export type FAQItem = { question: string; answer: string };

export type ServicePageData = {
  hero: {
    label: string;
    heading: string;
    highlight?: string;
    subheading: string;
    ctas: ServiceCTA[];
    icon: LucideIcon;
  };
  stack: {
    label?: string;
    title: string;
    subtitle: string;
    tabs?: StackTab[];
    cards?: StackCard[];
  };
  tech: {
    techs: string[];
  };
  projects: {
    items: ProjectItem[];
    viewAllHref?: string;
  };
  workflow: {
    title: string;
    subtitle?: string;
    steps: WorkflowStep[];
  };
  faq?: FAQItem[];
};
