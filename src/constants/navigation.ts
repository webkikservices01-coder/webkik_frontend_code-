export interface NavigationItem {
  label: string;
  href: string;
  description?: string;
}

export interface TabConfig {
  name: string;
  href: string;
  items: NavigationItem[];
}

export const tabConfigurations: TabConfig[] = [
  {
    name: "Features",
    href: "#features",
    items: [
      {
        label: "UI/UX",
        href: "/ui-ux-design",
        description: "User Interface & User Experience Design",
      },
      {
        label: "Graphic Design",
        href: "/graphic-design",
        description: "Visual Design & Branding",
      },
      {
        label: "Brand Identity",
        href: "/brand-identity",
        description: "Complete Brand Identity Solutions",
      },
    ],
  },
  {
    name: "Solutions",
    href: "#solutions",
    items: [
      {
        label: "Website Development",
        href: "/website-development",
        description: "Custom Website Development",
      },
      {
        label: "E-commerce Development",
        href: "/ecommerce-development",
        description: "Online Store Solutions",
      },
      {
        label: "App Development",
        href: "/app-development",
        description: "Mobile & Web Applications",
      },
    ],
  },
  {
    name: "Pricing",
    href: "#pricing",
    items: [
      {
        label: "Content Writing",
        href: "/content-writing",
        description: "Professional Content Creation",
      },
      {
        label: "Social Media Marketing",
        href: "/social-media-marketing",
        description: "Social Media Management & Marketing",
      },
      {
        label: "Pay Per Click Advertising",
        href: "/ppc-advertising",
        description: "Google Ads & PPC Campaigns",
      },
    ],
  },
];

export const getTabConfig = (tabName: string): TabConfig | undefined => {
  return tabConfigurations.find((tab) => tab.name === tabName);
};

export const getAllTabs = (): string[] => {
  return tabConfigurations.map((tab) => tab.name);
};
