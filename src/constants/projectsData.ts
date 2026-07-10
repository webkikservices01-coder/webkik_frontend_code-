// // @/constants/projectsData.ts

// export type ProjectType = "web" | "mobile" | "ecommerce" | "marketing" | "uiux";

// export interface Project {
//   id: number;
//   type: ProjectType | string; // Main Category (web, mobile, etc.)
//   subType: string;            // Sub Category (e.g., 'healthcare', 'fashion')
//   title: string;
//   location: string;           // Project ki location
//   description: string;
//   features: string[];
//   technologies: string[];
//   link: string;
//   sourceCode: string;
//   image: string;
//   thumbnail?: string;
//   color: string;
// }

// export const projects: Project[] = [
//   // ================= WEBSITES (Main: web) =================
//   {
//     id: 27,
//     type: "web",
//     subType: "real-estate",
//     title: "Essentia",
//     location: "Gurgaon, India",
//     description: "essentia Environments is a multidisciplinary design ecosystem delivering residential and commercial spaces from concept to completion.",
//     image: "/essentia-e.png",
// features: [
//       "Architecture, Interior, Exterior and Landscape.",
//       "Civil, Structural, and Turnkey Construction.",
//       "Bespoke Furniture and Décor.",
//     ],    technologies: ["React.js", "Tailwind CSS",],
//     link: "https://essentia.webkik.co.in/",
//     sourceCode: "",
//     color: "#E67E22",
//   },
//   {
//     id: 26,
//     type: "web",
//     subType: "restaurant",
//     title: "Krish's Indian Bistro",
//     location: "Hurfville, United States",
//     description: "the delicious world of Indian cuisine! Imagine a magical land where every bite tells a story, and every dish is a masterpiece.",
//     image: "/krish-indian-bistro.png",
//     features: ["Online Food Ordering", "Table Reservations", "Event Catering Management", "Dynamic Menu Showcase"],
//     technologies: ["Wordpress", "Elimenter",],
//     link: "https://krishsindiancuisine.com/",
//     sourceCode: "",
//     color: "#E67E22",
//   },
//   {
//     id: 25,
//     type: "web",
//     subType: "restaurant",
//     title: "Cross Culture",
//     location: "Haddonfield, United States",
//     description: "A premium restaurant website for an authentic Indian dining experience with online ordering, table reservations, and catering services.",
//     image: "/cross-culture.png",
//     features: ["Online Food Ordering", "Table Reservations", "Event Catering Management", "Dynamic Menu Showcase"],
//     technologies: ["React.js", "Tailwind CSS", "Cloudinary"],
//     link: "https://crossculturehaddonfield.com",
//     sourceCode: "",
//     color: "#E67E22",
//   },
//   {
//     id: 22,
//     type: "web",
//     subType: "beverages",
//     title: "WakeLab",
//     location: "Dubai, UAE",
//     description: "A lifestyle beverage brand redefining daily rituals with premium oat milk lattes and modern aesthetics.",
//     image: "/wakelab.png",
//     features: ["Minimalist Aesthetic", "Wholesale Portal", "Product Showcase", "Smooth Scroll"],
//     technologies: ["Next.js", "Tailwind CSS", "Framer Motion"],
//     link: "https://wakelab.life",
//     sourceCode: "",
//     color: "#1A1A1A",
//   },
//   {
//     id: 27,
//     type: "web",
//     subType: "certification",
//     title: "QSZ Gulf Certification Services",
//     location: "Dubai, UAE",
//     description:
//       "The Gulf‑region unit of Swiss certification body QS Zurich AG, offering ISO, AI‑management, ESG, sustainability solutions and training across UAE & GCC.",
//     image: "/qsgulf.png",
//     features: [
//       "ISO/IEC 42001 AI‑management auditing",
//       "ESG reporting & circular‑economy consulting",
//       "ISO certifications (9001, 14001, 45001)",
//       "Global coverage via Swiss‑accredited auditors",
//     ],
//     technologies: [
//       "Web enquiry forms",
//       "Client management",
//       "Course registration workflows",
//     ],
//     link: "https://www.qsgulf.com",
//     sourceCode: "",
//     color: "#0055A4",
//   },
//   {
//     id: 26,
//     type: "web",
//     subType: "restaurant",
//     title: "Rohan's Indian Bistro",
//     location: "Glassboro, New Jersey",
//     description: "A specialized Indian bistro website featuring a unique 'Tiffin Box' customization tool for personalized meal plans.",
//     image: "/rohans-bistro.png",
//     features: ["Custom Tiffin Box Creator", "Dynamic Menu Browsing", "Tiffin Service Plans", "Integrated Shopping Cart"],
//     technologies: ["React.js", "Tailwind CSS", "Node.js"],
//     link: "https://rohansindianbistro.com",
//     sourceCode: "",
//     color: "#D32F2F",
//   },
//   {
//     id: 13,
//     type: "web",
//     subType: "healthcare",
//     title: "Evolved Hair Restoration",
//     location: "Australia",
//     description: "India's leading hair transplant clinic website featuring advanced procedures and Australian safety protocols.",
//     image: "/evolved-web.png",
//     features: ["Multi-city Clinic Locator", "Advanced Procedure Showcases", "Australian Safety Protocols", "Doctor-Led Framework"],
//     technologies: ["Next.js", "Tailwind CSS", "Framer Motion"],
//     link: "https://evolvedhairindia.com",
//     sourceCode: "",
//     color: "#0A4F8A",
//   },
//   {
//     id: 6,
//     type: "ecommerce",
//     subType: "furniture",
//     title: "Essentia Home",
//     location: "Gurgaon, India",
//     description: "An online curator of luxury home décor and bespoke furniture in India.",
//     image: "/essentia.png",
//     features: ["Designer furnishings", "Custom solutions", "Secure payment", "Premium collaborations"],
//     technologies: ["E-commerce platform", "Payment gateway"],
//     link: "https://essentiahome.com",
//     sourceCode: "",
//     color: "#8B4513",
//   },
// //   {
// //   id: 6,
// //   type: "web", // Ya "ecommerce" agar aap shopping aspect dikhana chahte hain
// //   subType: "real-estate", // Industry ke hisab se behtar category
// //   title: "Essentia Environments",
// //   location: "Gurgaon, India",
// //   description: "A premium luxury interior design and architectural firm website showcasing world-class integrated design experiences.",
// //   image: "/essentia-evn.png", 
// //   features: [
// //     "Luxury Portfolio Showcase", 
// //     "High-End Visual Experience", 
// //     "Integrated Architecture Design", 
// //     "Bespoke Furniture Curator"
// //   ],
// //   technologies: ["Next.js", "Framer Motion", "Tailwind CSS"], // Screenshot ki smoothness dekh kar
// //   link: "https://essentiaenvironments.com/",
// //   sourceCode: "",
// //   color: "#000000", // Gold ya Black color theme ke liye
// // },
//   {
//     id: 24,
//     type: "web",
//     subType: "real-estate",
//     title: "Renascent Consultants",
//     location: "New Delhi, India",
//     description: "A corporate portfolio website for an Architecture, Engineering, and Interior Design firm highlighting sustainable solutions.",
//     image: "/renascent.png",
//     features: ["Corporate Portfolio Layout", "Service Showcase", "Direct Contact Integration", "Responsive Grid Gallery"],
//     technologies: ["React.js", "Tailwind CSS", "EmailJS"],
//     link: "https://renascent.co.in",
//     sourceCode: "",
//     color: "#B71C1C",
//   },

//   {
//     id: 9,
//     type: "web",
//     subType: "healthcare",
//     title: "OvenCharm Bakery",
//     location: "New Delhi, India",
//     description: "A charming bakery and patisserie in Gurgaon offering a wide range of sweet & savory baked goods.",
//     image: "/oven.png",
//     features: ["Custom cakes", "Online ordering", "Savory menu", "Catering services"],
//     technologies: ["Online ordering integration", "Responsive menu"],
//     link: "https://ovencharmbakery.com/",
//     sourceCode: "",
//     color: "#D2691E",
//   },
//   // ================= E-COMMERCE (Main: ecommerce) =================
//   {
//     id: 4,
//     type: "ecommerce",
//     subType: "fashion",
//     title: "Manmayi India",
//     location: "New Delhi, India",
//     description: "A contemporary women's fashion and jewellery portal showcasing ethnic suits and accessories.",
//     image: "/manmayi-ui.png",
//     features: ["Category Navigation", "Real-time Stock", "Mobile-First Layout", "Secure Gateway"],
//     technologies: ["Next.js", "Tailwind CSS", "Firebase"],
//     link: "https://manmayiindia.com",
//     sourceCode: "",
//     color: "#E91E63",
//   },
//   {
//     id: 21,
//     type: "ecommerce",
//     subType: "jewelry",
//     title: "Mangal Prem",
//     location: "Delhi, India",
//     description: "An exquisite jewelry store offering traditional and festive collections.",
//     image: "/mangal-prem-ui.png",
//     features: ["Festive Collections", "Zoom Product View", "Coupon Integration", "WhatsApp Support"],
//     technologies: ["Next.js", "Node.js", "MongoDB"],
//     link: "https://mangalprem.com",
//     sourceCode: "",
//     color: "#B8860B",
//   },
//   {
//     id: 23,
//     type: "ecommerce",
//     subType: "jewelry",
//     title: "House of Rings",
//     location: "New Delhi, India",
//     description: "A luxury jewelry e-commerce store specializing in diamond and gold rings.",
//     image: "/house-of-rings.png",
//     features: ["Shopify Integration", "HD Product Zoom", "Secure Checkout"],
//     technologies: ["Shopify", "Liquid"],
//     link: "https://houseofrings.com/",
//     sourceCode: "",
//     color: "#5D4037",
//   },

//   // ================= MOBILE APPS (Main: mobile) =================
//   {
//     id: 17,
//     type: "mobile",
//     subType: "react-native",
//     title: "My-Tie: Social & Dating App",
//     location: "London, UK",
//     description: "A dynamic social discovery app featuring matching, real-time chatting, and live streaming.",
//     image: "/vid/project1.mp4",
//     thumbnail: "/my-tie.png",
//     features: ["Matching Logic", "Live Streaming", "Activity Booking", "Real-time Chat"],
//     technologies: ["React Native", "Node.js", "Socket.io"],
//     link: "#",
//     sourceCode: "",
//     color: "#E40B53",
//   },
//   {
//     id: 19,
//     type: "mobile",
//     subType: "react-native",
//     title: "Civic Eye: Smart City App",
//     location: "New Delhi, India",
//     description: "A citizen-led civic issue reporting app with real-time status tracking.",
//     image: "/vid/project3.mp4",
//     thumbnail: "/Desktop - 13.jpg",
//     features: ["Geo-tagged Reporting", "Real-time Tracking", "Authority Directory", "Community Feed"],
//     technologies: ["React Native", "Google Maps API", "Firebase"],
//     link: "#",
//     sourceCode: "",
//     color: "#228B22",
//   },
//   {
//     id: 18,
//     type: "mobile",
//     subType: "react-native",
//     title: "Evolved Hair Restoration App",
//     location: "Australia",
//     description: "A premium mobile experience for healthcare scheduling and medical case studies.",
//     image: "/vid/project2.mp4",
//     thumbnail: "/evol-ui-ux.jpeg",
//     features: ["Appointment Flow", "Before/After Gallery", "Doctor Profiles", "Map Integration"],
//     technologies: ["Next.js", "Tailwind CSS", "Framer Motion"],
//     link: "#",
//     sourceCode: "",
//     color: "#000000",
//   },

//   // ================= UI/UX DESIGN (Main: uiux) =================
//   {
//     id: 11,
//     type: "uiux",
//     subType: "ecommerce-ui",
//     title: "CLICON - E-commerce UI Kit",
//     location: "Global Concept",
//     description: "A UI/UX design for a modern electronics e-commerce store.",
//     image: "/clicon-ui.png",
//     features: ["Desktop & Mobile Design", "Clean Hero Section", "Trending Grid"],
//     technologies: ["Figma"],
//     link: "#",
//     sourceCode: "",
//     color: "#0052CC",
//   }
// ];



// @/constants/projectsData.ts

export type ProjectType = "web" | "mobile" | "ecommerce" | "marketing" | "uiux";

export interface Project {
  id: number;
  type: ProjectType | string;
  subType: string;
  title: string;
  location: string;
  description: string;
  features: string[];
  technologies: string[];
  link: string;
  sourceCode: string;
  image: string;
  thumbnail?: string;
  color: string;
}

export const projects: Project[] = [
  // ================= WEBSITES (Main: web) =================
  {
    id: 26,
    type: "web",
    subType: "real-estate",
    title: "Essentia",
    location: "Gurgaon, India",
    description: "essentia Environments is a multidisciplinary design ecosystem delivering residential and commercial spaces from concept to completion.",
    image: "/essentia-e.png",
    features: [
      "Architecture, Interior, Exterior and Landscape.",
      "Civil, Structural, and Turnkey Construction.",
      "Bespoke Furniture and Décor.",
    ],
    technologies: ["React.js", "Tailwind CSS"],
    link: "https://essentia.webkik.co.in/",
    sourceCode: "",
    color: "#E67E22",
  },
  {
    id: 27,
    type: "web",
    subType: "restaurant",
    title: "Krish's Indian Bistro",
    location: "Hurfville, United States",
    description: "the delicious world of Indian cuisine! Imagine a magical land where every bite tells a story, and every dish is a masterpiece.",
    image: "/krish-indian-bistro.png",
    features: [
      "Delicious Food",
      "Friendly Service",
      "Relaxing",
      "Fresh Ingredients"
    ],
    technologies: ["Wordpress", "Elimenter"],
    link: "https://krishsindiancuisine.com/",
    sourceCode: "",
    color: "#E67E22",
  },
  {
    id: 22,
    type: "web",
    subType: "beverages",
    title: "WakeLab",
    location: "Dubai, UAE",
    description: "A lifestyle beverage brand redefining daily rituals with premium oat milk lattes and functional drinks. Features a sleek, modern interface for product exploration and partnerships.",
    image: "/wakelab.png",
    features: [
      "Modern & Minimalist Aesthetic",
      "Partner/Wholesale Application Portal",
      "Detailed Product Showcase",
      "Smooth Scroll & Animations"
    ],
    technologies: ["Next.js", "Tailwind CSS", "Framer Motion"],
    link: "https://wakelab.life",
    sourceCode: "",
    color: "#1A1A1A",
  },
  {
    id: 25,
    type: "web",
    subType: "restaurant",
    title: "Cross Culture",
    location: "Haddonfield, United States",
    description: "A premium restaurant website for an authentic Indian dining experience in Haddonfield. Features a visually rich interface with online ordering, table reservations, and catering services.",
    image: "/cross-culture.png",
    features: [
      "Online Food Ordering System",
      "Table Reservation Integration",
      "Event Catering Management",
      "Dynamic Menu Showcase",
    ],
    technologies: ["React.js", "Tailwind CSS", "Cloudinary"],
    link: "https://crossculturehaddonfield.com",
    sourceCode: "",
    color: "#E67E22",
  },
  {
    id: 30,
    type: "web",
    subType: "healthcare",
    title: "Evolved Hair Restoration",
    location: "Australia",
    description: "A professional hair restoration platform featuring advanced transplant techniques like QR678 and Direct Technique. Led by Dr. Ajay Dubey & Dr. Neeraj Pandey, the clinic implements Australian safety protocols for premium results in India.",
    image: "/evolved-web.png",
    features: [
      "Multi-Clinic Management",
      "Advanced Procedure Showcases (QR678, Hair Transplant)",
      "Doctor-Led Consultation Framework",
      "Result-Oriented Gallery Integration"
    ],
    technologies: ["Wordpress"],
    link: "https://evolvedhairindia.com/",
    sourceCode: "",
    color: "#000000",
  },
  {
    id: 7,
    type: "web",
    subType: "certification",
    title: "QSZ Gulf Certification Services",
    location: "Dubai, UAE",
    description: "The Gulf‑region unit of Swiss certification body QS Zurich AG, offering ISO, AI‑management, ESG, sustainability solutions and training across UAE & GCC.",
    image: "/qsgulf.png",
    features: [
      "ISO/IEC 42001 AI‑management auditing",
      "ESG reporting & circular‑economy consulting",
      "ISO certifications (9001, 14001, 45001)",
      "Global coverage via Swiss‑accredited auditors",
    ],
    technologies: [
      "Web enquiry forms",
      "Client management",
      "Course registration workflows",
    ],
    link: "https://www.qsgulf.com",
    sourceCode: "",
    color: "#0055A4",
  },
  {
    id: 31,
    type: "web",
    subType: "restaurant",
    title: "Rohan's Indian Bistro",
    location: "Glassboro, New Jersey",
    description: "A specialized Indian bistro website featuring a unique 'Tiffin Box' customization tool. It offers a seamless experience for users to browse menus and create personalized meal plans.",
    image: "/rohans-bistro.png",
    features: [
      "Custom Tiffin Box Creator",
      "Dynamic Menu Browsing",
      "Specialized Tiffin Service Plans",
      "Integrated Shopping Cart System"
    ],
    technologies: ["React.js", "Tailwind CSS", "Node.js"],
    link: "https://rohansindianbistro.com",
    sourceCode: "",
    color: "#D32F2F",
  },
  {
    id: 24,
    type: "web",
    subType: "real-estate",
    title: "Renascent Consultants",
    location: "Delhi, India",
    description: "A corporate portfolio website for an Architecture, Engineering, and Interior Design firm. It highlights their sustainable and innovative design solutions across various verticals.",
    image: "/renascent.png",
    features: [
      "Corporate Portfolio Layout",
      "Service & Expertise Showcase",
      "Direct Contact Integration",
      "Responsive Grid Gallery"
    ],
    technologies: ["React.js", "Tailwind CSS", "EmailJS"],
    link: "https://renascent.co.in",
    sourceCode: "",
    color: "#B71C1C",
  },
  {
    id: 9,
    type: "web",
    subType: "bakery",
    title: "OvenCharm Bakery",
    location: "Delhi, India",
    description: "A charming bakery and patisserie in Gurgaon offering a wide range of sweet & savory baked goods including cakes, pastries, sandwiches, rolls, and more.",
    image: "/oven.png",
    features: [
      "Custom and specialty cakes",
      "Online ordering & delivery",
      "Savory sandwiches & rolls",
      "Catering for parties",
    ],
    technologies: [
      "Online ordering integration",
      "Responsive menu",
      "Instagram & phone ordering",
    ],
    link: "https://ovencharmbakery.com/",
    sourceCode: "",
    color: "#D2691E",
  },

  // ================= E-COMMERCE (Main: ecommerce) =================
  {
    id: 2,
    type: "ecommerce",
    subType: "toys",
    title: "Vikrida - Toy Store",
    location: "Delhi, India",
    description: "A vibrant e-commerce store dedicated to children's toys, educational kits, and games. Designed with a playful UI for easy navigation by age and category.",
    image: "/vikrida-ui.png",
    features: [
      "Shop by Age & Category Filters",
      "Dynamic Search & Wishlist",
      "Secure Checkout Integration",
      "Playful & Responsive Design"
    ],
    technologies: ["Next.js", "Tailwind CSS", "Shopify API"],
    link: "https://vikrida.com",
    sourceCode: "",
    color: "#2E86C1",
  },
  {
    id: 23,
    type: "ecommerce",
    subType: "jewelry",
    title: "House of Rings",
    location: "Delhi, India",
    description: "A luxury jewelry e-commerce store specializing in diamond, gold, and lab-grown rings. The design focuses on elegance, showcasing intricate details with high-quality imagery.",
    image: "/hous-of-ring.jpeg",
    features: [
      "Shopify Store Integration",
      "Collection-based Navigation",
      "High-Definition Product Zoom",
      "Secure Checkout Experience"
    ],
    technologies: ["Shopify", "Liquid", "JavaScript"],
    link: "https://houseofrings.com/",
    sourceCode: "",
    color: "#5D4037",
  },
  {
    id: 6,
    type: "ecommerce",
    subType: "furniture",
    title: "Essentia Home",
    location: "Gurgaon, India",
    description: "An online curator of luxury home décor and bespoke furniture in India, offering categories like furniture, lighting, barware, rugs, art, fragrances and more.",
    image: "/essentia.png",
    features: [
      "Curated designer furnishings & décor",
      "Premium collaborations (Rimadesio, Tom Dixon)",
      "Custom/bespoke furniture solutions",
      "Secure payment via cards, UPI and net‑banking",
    ],
    technologies: [
      "E‑commerce platform",
      "Payment gateway",
      "Responsive design",
    ],
    link: "https://essentiahome.com",
    sourceCode: "",
    color: "#8B4513",
  },
  {
    id: 4,
    type: "ecommerce",
    subType: "fashion",
    title: "Manmayi India",
    location: "Delhi India",
    description: "A contemporary women's fashion and jewellery portal. Showcases a wide range of ethnic suits, kurtis, and handcrafted accessories with a user-friendly interface.",
    image: "/manmayi-ui.png",
    features: [
      "Category-based Navigation",
      "Real-time Stock Updates",
      "Mobile-First Responsive Layout",
      "Secure Payment Gateway"
    ],
    technologies: ["Next.js", "Tailwind CSS", "Firebase"],
    link: "https://manmayiindia.com",
    sourceCode: "",
    color: "#E91E63",
  },
  {
    id: 21,
    type: "ecommerce",
    subType: "jewelry",
    title: "Mangal Prem",
    location: "Delhi, India",
    description: "An exquisite jewelry store offering traditional and festive collections. The platform highlights intricate designs with a luxurious, gold-themed interface.",
    image: "/mangal-prem-ui.png",
    features: [
      "Festive Collection Showcases",
      "Zoom-on-hover Product View",
      "Coupon Code Integration",
      "WhatsApp Chat Support"
    ],
    technologies: ["Next.js", "Node.js", "MongoDB"],
    link: "https://mangalprem.com",
    sourceCode: "",
    color: "#B8860B",
  },

  // ================= UI/UX PROJECTS (Main: uiux) =================
  {
    id: 16,
    type: "uiux",
    subType: "restaurant-ui",
    title: "Krish's Indian Bistro",
    location: "Hurfville, United States",
    description: "Krish's Indian Bistro is a modern culinary website designed to showcase an authentic yet contemporary Indian dining experience.",
    image: "/krish-bistro-uiux.png",
    features: [
      "Visual Storytelling & Appetite Appeal",
      "Interactive Digital Menu",
      "Integrated Reservation System",
      "Visual Identity & Color Palette"
    ],
    technologies: ["Figma", "Mobile App Design"],
    link: "https://www.behance.net/gallery/244353041/Food-Restaurant-Website",
    sourceCode: "",
    color: "#34A853",
  },
  {
    id: 12,
    type: "uiux",
    subType: "jewelry-ui",
    title: "House of Rings",
    location: "Delhi, India",
    description: "House of Rings is a premium jewelry brand focusing on luxury, elegance, and artisanal craftsmanship.",
    image: "/house-of-ring-uiux.png",
    features: [
      "Logo & Typography",
      "Color Palette",
      "Packaging Design",
      "Visual Imagery"
    ],
    technologies: ["Figma", "UI/UX Design", "Wireframing"],
    link: "https://www.behance.net/gallery/244354405/House-of-Rings-Branding",
    sourceCode: "",
    color: "#FFA500",
  },
  {
    id: 15,
    type: "uiux",
    subType: "healthcare-ui",
    title: "Evolved Hair Transplant",
    location: "Australia",
    description: "Evolved is a specialized medical and aesthetic website designed for a hair restoration clinic. The project focuses on building trust.",
    image: "/evoled-uiux.png",
    features: [
      "Trust-Building Visual Hierarchy",
      "Educational Content Modules",
      "Conversion-Optimized UI",
      "Design Aesthetic & Color Palette"
    ],
    technologies: ["Figma", "Mobile App Design"],
    link: "https://www.behance.net/gallery/244353345/Hair-Transplant-website-design",
    sourceCode: "",
    color: "#D946EF",
  },
  {
    id: 13,
    type: "uiux",
    subType: "civic-ui",
    title: "Civic Eye",
    location: "Delhi, India",
    description: "The Civic eye Issue Website is a digital platform designed to bridge the gap between citizens and local government bodies.",
    image: "/civic-uiux.png",
    features: [
      "User-Centric Dashboard",
      "Interactive Map Integration",
      "Visual Identity & UI Design",
      "Responsive & Mobile-First Approach"
    ],
    technologies: ["Figma", "UI/UX Design"],
    link: "https://www.behance.net/gallery/244354021/Civic-Issue-Website",
    sourceCode: "",
    color: "#0A4F8A",
  },
  {
    id: 14,
    type: "uiux",
    subType: "fashion-ui",
    title: "Forman",
    location: "Delhi, India",
    description: "Forman is a premium e-commerce platform dedicated to high-end men’s fashion. The website is designed to provide a seamless shopping experience.",
    image: "/forman-uiux.png",
    features: [
      "Minimalist & Bold UI Design",
      "Immersive Product Discovery",
      "User Experience (UX) & Navigation",
      "Visual Identity & Color Palette"
    ],
    technologies: ["Figma", "UI/UX Design"],
    link: "https://www.behance.net/gallery/244353663/Fashion-Cloth-Website",
    sourceCode: "",
    color: "#4CAF50",
  },
  {
    id: 32,
    type: "uiux",
    subType: "furniture-ui",
    title: "Rosepetal Home Furnishing",
    location: "Delhi, India",
    description: "Rosepetal is a high-end e-commerce website design tailored for the home decor and furnishing industry.",
    image: "/rosepetal-uiux.png",
    features: [
      "Elegant & Airy UI Design",
      "Lifestyle-Centric Product Displays",
      "Intuitive Shopping Experience",
      "Visual Identity & Color Palette"
    ],
    technologies: ["Figma", "Mobile App Design"],
    link: "https://www.behance.net/gallery/244352773/Home-Furnshing-Website-Design",
    sourceCode: "",
    color: "#34A853",
  },

  // ================= MARKETING PROJECTS (Main: marketing) =================
  {
    id: 17,
    type: "marketing",
    subType: "healthcare-marketing",
    title: "Evolved Hair Transplant",
    location: "Australia",
    description: "Evolved Hair Transplant is a high-end medical-aesthetic platform designed to bridge the gap between clinical expertise and patient trust.",
    image: "/evoled-uiux.png",
    features: [
      "Performance marketing",
      "SEO",
      "Premium Aesthetic",
      "Social Media Marketing"
    ],
    technologies: ["marketing", "seo"],
    link: "https://evolvedhairindia.com/",
    sourceCode: "",
    color: "#34A853",
  },
  {
    id: 19,
    type: "marketing",
    subType: "broadband-marketing",
    title: "Sky Digital Service",
    location: "Gurugram, Haryana",
    description: "Sky Digital Service is a dynamic broadband and entertainment platform designed to deliver high-performance internet and digital content.",
    image: "/sky-marketing.png",
    features: [
      "Bundled Value Proposition",
      "Performance marketing",
      "SEO",
      "Social Media Marketing"
    ],
    technologies: ["marketing", "seo"],
    link: "https://skydigitalservice.net/",
    sourceCode: "",
    color: "#34A853",
  },
  {
    id: 18,
    type: "marketing",
    subType: "automotive-marketing",
    title: "Citi Glass",
    location: "Delhi, India",
    description: "Citi Glass is a professional service platform specialized in automotive glass repair and replacement. The website is designed for high-speed lead generation.",
    image: "/citiglass-marketing.png",
    features: [
      "Conversion-Focused Lead Magnet Form",
      "Social Media Marketing",
      "Performance marketing",
      "SEO",
    ],
    technologies: ["marketing", "seo"],
    link: "https://citiglass.co.in/",
    sourceCode: "",
    color: "#34A853",
  },
  {
    id: 29,
    type: "marketing",
    subType: "industrial-marketing",
    title: "Vardhman",
    location: "Rajasthan, India",
    description: "Vardhman is a leading industrial manufacturing platform specializing in high-quality Rubber & PVC Hoses, Sheets, and Insulating Mats.",
    image: "/vardhman-marketing.png",
    features: [
      "Performance marketing",
      "SEO",
      "Direct Inbound Strategy",
      "Transparency & Safety"
    ],
    technologies: ["marketing", "seo"],
    link: "https://www.vardhman.world/",
    sourceCode: "",
    color: "#34A853",
  },

  // ================= MOBILE VIDEO PROJECTS (Main: mobile) =================
  {
    id: 101, // Adjusted ID to avoid conflicts
    type: "mobile",
    subType: "react-native",
    title: "My-Tie: Social & Dating App",
    location: "London, UK",
    description: "A dynamic social discovery app featuring user matching, real-time chatting, live streaming, and activity booking with integrated payment gateways.",
    image: "/vid/project1.mp4",
    thumbnail: "/my-tie.png",
    features: [
      "Advanced Filtering & Matching Logic",
      "Live Streaming & Real-time Chat",
      "Activity/Club Booking System",
      "Interactive User Profiles & Reviews"
    ],
    technologies: ["React Native", "Node.js", "Socket.io", "WebRTC"],
    link: "#",
    sourceCode: "",
    color: "#E40B53",
  },
  {
    id: 102, // Adjusted ID
    type: "mobile",
    subType: "react-native",
    title: "Evolved Hair Restoration App",
    location: "Australia",
    description: "A premium mobile experience for a healthcare clinic featuring appointment scheduling, case study galleries, and detailed medical information.",
    image: "/vid/project2.mp4",
    thumbnail: "/evol-ui-ux.jpeg",
    features: [
      "Seamless Appointment Booking Flow",
      "Before/After Case Study Gallery",
      "Doctor Profiles & FAQ Sections",
      "Location & Map Integration"
    ],
    technologies: ["Next.js", "Tailwind CSS", "Framer Motion"],
    link: "#",
    sourceCode: "",
    color: "#000000",
  },
  {
    id: 103, // Adjusted ID
    type: "mobile",
    subType: "react-native",
    title: "Civic Eye: Smart City App",
    location: "Delhi, India",
    description: "A citizen-led civic issue reporting app. Users can report problems like drainage or electricity, track status, and connect with local authorities.",
    image: "/vid/project3.mp4",
    thumbnail: "/Desktop - 13.jpg",
    features: [
      "Geo-tagged Issue Reporting (Camera/Location)",
      "Real-time Issue Status Tracking",
      "Authority Directory (Netaas in area)",
      "Community Feed & Reels"
    ],
    technologies: ["React Native", "Google Maps API", "Firebase"],
    link: "#",
    sourceCode: "",
    color: "#228B22",
  }
];