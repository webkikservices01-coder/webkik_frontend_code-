import { useEffect } from "react";
import ReviewsSection from "@/components/ReviewSection";

const menuItems = [
  { title: "Home", id: "home" },
  { title: "My Self", id: "my-self" },
  { title: "Experience", id: "experience" },
  { title: "My Work", id: "my-work" },
  { title: "Reviews", id: "reviews" },
  { title: "Certifications", id: "certifications" },
  { title: "My YouTube", id: "contributions" },
  { title: "Contact", id: "contact" },
];

const reviewsData = {
  heading: "Some Reviews",
  list: [
    {
      client: "Ritika Sharma",
      via: "Verified Client",
      review:
        "Wonderful service and smooth communication. Truly a stress-free experience!",
    },
    {
      client: "Nikhil Mehra",
      via: "Verified Client",
      review:
        "Delivered exactly what I needed, even better than I expected. Will definitely come back!",
    },
    {
      client: "Tanvi Desai",
      via: "Verified Client",
      review:
        "The team understood my vision perfectly and executed it without a hitch. Highly recommended.",
    },
    {
      client: "Rukaiya Bashir",
      via: "Verified Client",
      review:
        "Professional, responsive, and reliable — a rare combination. Very impressed.",
    },
    {
      client: "Adnan Shaikh",
      via: "Verified Client",
      review:
        "Met all deadlines and gave helpful suggestions throughout the project. Great experience.",
    },
    {
      client: "Aamir Qureshi",
      via: "Verified Client",
      review:
        "They nailed every detail. Honestly, it felt like an in-house team was working with me.",
    },
    {
      client: "Meenal Patil",
      via: "Verified Client",
      review:
        "Fast, friendly, and flawless. Can't believe how easy the whole process was!",
    },
    {
      client: "Saurabh Pandey",
      via: "Trusted Referral",
      review:
        "A friend recommended them and I couldn’t be happier. Super smooth and professional!",
    },
    {
      client: "Rekha Kapoor",
      via: "Verified Client",
      review:
        "Got my entire site redone — and they delivered before time. Love the attention to detail.",
    },
    {
      client: "Deepak Bhardwaj",
      via: "Verified Client",
      review:
        "Very happy with the outcome. They stayed in touch throughout and handled last-minute changes well.",
    },
    {
      client: "Sanjana Iyer",
      via: "Verified Client",
      review:
        "Loved working with them. Felt like I was working with someone who truly cared about the project.",
    },
    {
      client: "Jitendra Rawat",
      via: "Verified Client",
      review:
        "Solid work and no micromanagement needed. Delivered exactly what was promised.",
    },
    {
      client: "Tanvi Desai",
      via: "Trusted Referral",
      review:
        "Got referred through a community group. Was skeptical at first, but now I'm a fan!",
    },
    {
      client: "Adnan Shaikh",
      via: "Trusted Referral",
      review:
        "My cousin referred me and honestly, this was the best development team I’ve worked with.",
    },
  ],
};

const themes = [
  {
    layer1: "#F8F6F6",
    layer2: "#F5D061",
    layer3: "#2A363B",
    layer4: "#CF4647",
  },
  {
    layer1: "#222831",
    layer2: "#393E46",
    layer3: "#00ADB5",
    layer4: "#EEEEEE",
  },
  {
    layer1: "#222831",
    layer2: "#393E46",
    layer3: "#EEEEEE",
    layer4: "#00ADB5",
  },
  {
    layer1: "#222831",
    layer2: "#393E46",
    layer3: "#00ADB5",
    layer4: "#EEEEEE",
  },
  {
    layer1: "#222831",
    layer2: "#393E46",
    layer3: "#FFD369",
    layer4: "#EEEEEE",
  },
  {
    layer1: "#222831",
    layer2: "#EEEEEE",
    layer3: "#00ADB5",
    layer4: "#393E46",
  },
  {
    layer1: "#222831",
    layer2: "#393E46",
    layer3: "#00ADB5",
    layer4: "#EEEEEE",
  },
  {
    layer1: "#F8F8F8",
    layer2: "#434343",
    layer3: "#FAEBCD",
    layer4: "#F7C873",
  },
  {
    layer1: "#F8F6F6",
    layer2: "#F5D061",
    layer3: "#2A363B",
    layer4: "#CF4647",
  },
];

export default function PortfolioPage() {
  useEffect(() => {
    const applyTheme = (theme) => {
      const root = document.documentElement;
      root.style.setProperty("--themeColor1", theme.layer1);
      root.style.setProperty("--themeColor2", theme.layer2);
      root.style.setProperty("--themeColor3", theme.layer3);
      root.style.setProperty("--themeColor4", theme.layer4);
    };

    applyTheme(themes[4]);
  }, []);

  return (
    <div className="portfolio-page ">
      <div id="reviews" className="view-element">
        <ReviewsSection heading={reviewsData.heading} list={reviewsData.list} />
      </div>
    </div>
  );
}
