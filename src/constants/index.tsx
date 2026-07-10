// src/constants/index.ts (or wherever your @/constants is pointing to)

// Defining the allowed types based on your frontend tabs
export type ProjectType = "design" | "development" | "marketing";

// Defining the structure of a single project
export interface Project {
  id: string | number;
  title: string;
  description: string;
  type: ProjectType;
  image: string;      // You can also use 'thumbnail' based on your frontend logic
  link: string;
  technologies: string[];
}

// Your projects array
export const projects: Project[] = [
  {
    id: 1,
    title: "Callas",
    description: "Elegance and Comfort That Truly Feels Like HomeSmart, Stylish Furniture Designed for Smarter and Better Living.",
    type: "design",
    image: "home_projects/design/callas.webp",
    link: "https://www.behance.net/gallery/247279613/Callas",
    technologies: ["Website Design", "Home Furniture"],
  },
  {
    id: 2,
    title: "Krish Indian Bistro",
    description: "A Place Where Every Craving Finds Its Perfect MatchBold Authentic Indian Flavors That Leave Truly Unforgettable Memories.",
    type: "design",
    image: "home_projects/design/krish.webp",
    link: "https://www.behance.net/gallery/244353041/Food-Restaurant-Website",
    technologies: ["Website Design", "Restaurant"],
  },
  {
    id: 3,
    title: "My Tie",
    description: "Find Someone Who Matches Your Vibe and PassionsConnect With People Who Love Everything You Love.",
    type: "design", // This will show up in the active tab based on your UIUX fallback logic
    image: "home_projects/design/mytie.webp",
    link: "https://www.behance.net/gallery/249567547/My-Tie",
    technologies: ["App Design", "Dating App"],
  },
  {
    id: 4,
    title: "Civic Eye",
    description: "Your City Deserves Your Voice — It's Time to Speak UpReport Local Issues Easily and Drive Real, Meaningful Community Change.",
    type: "design",
    image: "home_projects/design/civic-eye.webp",
    link: "https://www.behance.net/gallery/244354021/Civic-Issue-Websitey",
    technologies: ["App Design", "Civic Issue"],
  },
  {
    id: 5,
    title: "Wisdome Floors",
    description: "Gaining the Right Knowledge Today That Builds a Much Better TomorrowEmpowering Minds, Shaping Brighter Lives and Growing One Step at a Time.",
    type: "design", // This will show up in the active tab based on your UIUX fallback logic
    image: "home_projects/design/wisdom.webp",
    link: "https://wisdomfloors.com/",
    technologies: ["Website Design", "Real Estate"],
  },
  {
    id: 6,
    title: "House Of Rings",
    description: "Where Every Ring Tells a Beautiful and Timeless StoryCrafted in Pure Gold and Diamonds, Sealed with Eternal Love.",
    type: "design", // This will show up in the active tab based on your UIUX fallback logic
    image: "home_projects/design/houseofring.webp",
    link: "https://www.houseofrings.com/",
    technologies: ["Website Design", "Jwellery"],
  },
  {
    id: 7,
    title: "Rosepetal",
    description: "Because Beauty Naturally Blooms in Every Carefully Crafted PetalWe Make Your Most Special and Cherished Moments Even More Magical.",
    type: "design", // This will show up in the active tab based on your UIUX fallback logic
    image: "home_projects/design/rosepetal.webp",
    link: "https://www.behance.net/gallery/244352773/Home-Furnshing-Website-Design",
    technologies: ["Website Design", "Home Furnishing"],
  },
  {
    id: 8,
    title: "Essentia Environments",
    description: "Creating Beautiful Spaces That Truly Inspire a Better Way of LivingThoughtfully Designing Environments You Will Always Love Coming Back To.",
    type: "design", // This will show up in the active tab based on your UIUX fallback logic
    image: "home_projects/design/essentia.webp",
    link: "https://www.behance.net/gallery/245592825/Architecture-Website-Design",
    technologies: ["Website Design", "Architecture"],
  },
  {
    id: 9,
    title: "Nyuk",
    description: "Sip Bold, Stay Refreshed and Live a Little LouderPremium Handcrafted Cocktail Flavors Crafted With Absolutely Zero Compromise.",
    type: "design", // This will show up in the active tab based on your UIUX fallback logic
    image: "home_projects/design/nyuk.webp",
    link: "#",
    technologies: ["Website Design", "Beverages"],
  },
  {
    id: 10,
    title: "Swaag Pajji",
    description: "Wear the Vibe, Turn Heads and Own Every StreetWhere Bold Desi Swag Meets Fresh and Modern Everyday Style.",
    type: "design", // This will show up in the active tab based on your UIUX fallback logic
    image: "home_projects/design/Swaag.webp",
    link: "https://www.behance.net/gallery/249570783/Swaag-Pajji",
    technologies: ["Website Design", "Fashion"],
  },
  {
    id: 11,
    title: "Essentia Environments",
    description: "Creating Beautiful Spaces That Truly Inspire a Better Way of LivingThoughtfully Designing Environments You Will Always Love Coming Back To.",
    type: "development", // This will show up in the active tab based on your UIUX fallback logic
    image: "home_projects/design/essentia.webp",
    link: "https://essentiaenvironments.com/",
    technologies: ["Website Design", "Architecture"],
  },
  {
    id: 12,
    title: "Wakelab",
    description: "Your Daily Ritual, Completely and Boldly RedefinedClean, Bold 100% Arabica Coffee Built for the Way You Live.",
    type: "development", // This will show up in the active tab based on your UIUX fallback logic
    image: "home_projects/design/wakelab.webp",
    link: "https://www.wakelab.life/",
    technologies: ["Website Design", "Beverages"],
  },
  {
    id: 13,
    title: "Rosepetal",
    description: "Premium Bedsheets That Tell a Completely Different StoryLuxury Bedding Crafted for the Most Restful Sleep of Your Life.",
    type: "development", // This will show up in the active tab based on your UIUX fallback logic
    image: "home_projects/design/rosepetal.webp",
    link: "https://rosepetalhome.com/",
    technologies: ["Website Design", "Home Furnishing"],
  },
  {
    id: 14,
    title: "Peace in Himalayas",
    description: "Take a Leap of Adventure and Explore the Unexplored HimalayasWhere Every Moment Turns Into a Beautiful Lifelong Memory.",
    type: "development", // This will show up in the active tab based on your UIUX fallback logic
    image: "home_projects/design/peaceinhimalaya.webp",
    link: "https://peaceinhimalayas.com/",
    technologies: ["Website Design", "Travel"],
  },
  {
    id: 15,
    title: "Manamayi",
    description: "Elebrate the Rich Heritage of Traditional Maheshwari FashionHandcrafted Indian Clothing and Jewellery Made for Every Occasion.",
    type: "development", // This will show up in the active tab based on your UIUX fallback logic
    image: "home_projects/design/manmayi.webp",
    link: "https://manmayiindia.com/",
    technologies: ["Website Design", "Fashion"],
  },
  {
    id: 16,
    title: "Vikrida",
    description: "he Most Exciting and Fun Toys Picked Just for Your Little OneShop Smart by Age and Bring More Joy to Every Childhood Moment.",
    type: "development", // This will show up in the active tab based on your UIUX fallback logic
    image: "home_projects/design/Vikrida.webp",
    link: "https://www.vikrida.com/",
    technologies: ["Website Design", "Kids, Toys"],
  },
  {
    id: 17,
    title: "Sshyn",
    description: "Skin, Metabolism, Wellbeing)Drink Better, Feel Lighter and Glow Naturally From the Inside OutClinically Inspired Nutrition Crafted to Support Your Skin and Wellbeing.",
    type: "development", // This will show up in the active tab based on your UIUX fallback logic
    image: "home_projects/design/sshyn.webp",
    link: "https://sshyn.com/",
    technologies: ["Website Design", "Skin Health"],
  },
  {
    id: 18,
    title: "Callas",
    description: "Elegance and Comfort That Truly Feels Like HomeSmart, Stylish Furniture Designed for Smarter and Better Living.",
    type: "development",
    image: "home_projects/design/callas.webp",
    link: "https://www.callas.in/",
    technologies: ["Website Design", "Home Furniture"],
  },
  {
    id: 19,
    title: "Essentia Home",
    description: "Where Artisanal Craftsmanship Meets Timeless Luxury Design Statement Furniture and Elegant Decor for Spaces That Truly Inspire.",
    type: "development", // This will show up in the active tab based on your UIUX fallback logic
    image: "home_projects/design/essentiahome.webp",
    link: "https://www.essentiahome.com/",
    technologies: ["Web Design", "Home Decor"],
  },
  {
    id: 20,
    title: "Rohan Indian Bistro",
    description: "Experience the True Art of Authentic Indian FlavorsWhere Every Dish is Crafted with Passion and Purpose.",
    type: "development", // This will show up in the active tab based on your UIUX fallback logic
    image: "home_projects/design/rohanindianbistro.webp",
    link: "https://rohansindianbistro.com/",
    technologies: ["Web Design", "Restaurant"],
  }
  ,
  {
    id: 21,
    title: "Citi Glass",
    description: "Expert Windshield Repair and Replacement You Can Always Rely OnFast, Affordable and Reliable Automotive Glass Services Right in Delhi.",
    type: "marketing", // This will show up in the active tab based on your UIUX fallback logic
    image: "home_projects/design/citiglass.webp",
    link: "https://citiglass.co.in/",
    technologies: ["Website Design", "Car Replacement"],
  },
  {
    id: 22,
    title: "Tipsy",
    description: "From sun-kissed styles to midnight moods. Discover lingerie crafted for ultimate comfort and undeniable confidence.",
    type: "marketing", // This will show up in the active tab based on your UIUX fallback logic
    image: "home_projects/design/tipsy.webp",
    link: "https://tipsy.in/",
    technologies: ["Website Design", "Lingerie"],
  },
 // ... (previous projects)
  {
    id: 23,
    title: "Qs Gulf",
    description: "Your Trusted Swiss-Backed Partner...",
    type: "marketing",
    image: "home_projects/design/QsGulf.webp",
    link: "https://www.qsgulf.com/",
    technologies: ["Website Design", "ISO"],
  },
  {
    id: 24,
    title: "Renascent Consultants",
    description: "Designing Healthcare and Institutional...",
    type: "marketing",
    image: "home_projects/design/renascent.webp",
    link: "https://renascent.co.in/",
    technologies: ["Website Design", "Architecture"],
  },
  {
    id: 25, // CHANGED FROM 23
    title: "Evolved Hair India",
    description: "Australia's Most Trusted Hair Restoration...",
    type: "marketing",
    image: "home_projects/design/evolved.webp",
    link: "https://evolvedhairindia.com/",
    technologies: ["Website Design", "Healthcare"],
  },
  {
    id: 26, // CHANGED FROM 24
    title: "Essentia Environments",
    description: "Creating Beautiful Spaces That Truly...",
    type: "marketing",
    image: "home_projects/design/essentia.webp",
    link: "https://essentiaenvironments.com/",
    technologies: ["Website Design", "Architecture"],
  },
  {
    id: 27, // CHANGED FROM 25
    title: "Vardhman",
    description: "For over four decades...",
    type: "marketing",
    image: "home_projects/design/vardhman.webp",
    link: "https://www.rubberindia.in/",
    technologies: ["Website Design", "Plastic products"],
  },
  {
    id: 28, // CHANGED FROM 26
    title: "Managal Prem",
    description: "Necklace, Earrings, Rings, Bracelets...",
    type: "marketing",
    image: "home_projects/design/mangalprem.webp",
    link: "https://www.mangalprem.com/",
    technologies: ["Website Design", "Jwellery, Fashion"],
  }
];
// src/constants/index.ts

// Existing Project data...
// export const projects = [ ... ];

// --- NEW CASE STUDIES DATA ---

export interface CaseStudy {
  id: string | number;
  projectName: string; // Added this field
  title: string;
  image: string;
  link: string;
}

export const caseStudies: CaseStudy[] = [
  {
    id: 1,
    projectName: "Citi Glass",
    title: "Journey Started from 30 Reviews to 2,250+ Reviews in Just 5 Years",
    image: "/case_study/citiglass.webp",
    link: "#",
  },
  {
    id: 2,
    projectName: "Essentia Environments",
    title: "From Website Audit to AI Development — A 3-Year Transformation",
    image: "/case_study/essentia.webp",
    link: "#",
  },
  {
    id: 3,
    projectName: "House Of Rings",
    title: "From Shopify ERP Integration to Business Automation in 1 Year",
    image: "/case_study/houseofring.webp",
    link: "#",
  },
  {
    id: 4,
    projectName: "Renascent",
    title: "From Social Media to Performance Marketing — A 2-Year Growth Journey",
    image: "/case_study/renascent.webp",
    link: "#",
  },
  {
    id: 5,
    projectName: "Tipsy Beauty",
    title: "From Social Media to Performance Marketing — A 2-Year Growth Journey",
    image: "/case_study/tipsy.webp",
    link: "#",
  }
];