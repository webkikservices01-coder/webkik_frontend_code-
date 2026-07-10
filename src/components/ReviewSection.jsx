// "use client";

// import React, { useEffect, useState, useRef } from "react";
// import {
//   Carousel,
//   CarouselContent,
//   CarouselItem,
//   CarouselNext,
//   CarouselPrevious,
// } from "@/components/ui/carousel";
// import { User } from "lucide-react";
// import Autoplay from "embla-carousel-autoplay"; // Ye import zaroori hai

// // ==================== DATA SECTION ====================

// const reviewsData = {
//   heading: "What our Clients Say",
//   list: [
//     { client: "Ritika Sharma", via: "Verified Client", review: "Wonderful service and smooth communication. Truly a stress-free experience!" },
//     { client: "Nikhil Mehra", via: "Verified Client", review: "Delivered exactly what I needed, even better than I expected. Will definitely come back!" },
//     { client: "Tanvi Desai", via: "Verified Client", review: "The team understood my vision perfectly and executed it without a hitch. Highly recommended." },
//     { client: "Rukaiya Bashir", via: "Verified Client", review: "Professional, responsive, and reliable — a rare combination. Very impressed." },
//     { client: "Adnan Shaikh", via: "Verified Client", review: "Met all deadlines and gave helpful suggestions throughout the project. Great experience." },
//     { client: "Aamir Qureshi", via: "Verified Client", review: "They nailed every detail. Honestly, it felt like an in-house team was working with me." },
//     { client: "Meenal Patil", via: "Verified Client", review: "Fast, friendly, and flawless. Can't believe how easy the whole process was!" },
//     { client: "Saurabh Pandey", via: "Trusted Referral", review: "A friend recommended them and I couldn’t be happier. Super smooth and professional!" },
//     { client: "Rekha Kapoor", via: "Verified Client", review: "Got my entire site redone — and they delivered before time. Love the attention to detail." },
//     { client: "Deepak Bhardwaj", via: "Verified Client", review: "Very happy with the outcome. They stayed in touch throughout and handled last-minute changes well." },
//     { client: "Sanjana Iyer", via: "Verified Client", review: "Loved working with them. Felt like I was working with someone who truly cared about the project." },
//     { client: "Jitendra Rawat", via: "Verified Client", review: "Solid work and no micromanagement needed. Delivered exactly what was promised." },
//     { client: "Tanvi Desai", via: "Trusted Referral", review: "Got referred through a community group. Was skeptical at first, but now I'm a fan!" },
//     { client: "Adnan Shaikh", via: "Trusted Referral", review: "My cousin referred me and honestly, this was the best development team I’ve worked with." },
//   ],
// };

// const themes = [
//   { layer1: "#F8F6F6", layer2: "#F5D061", layer3: "#2A363B", layer4: "#CF4647" },
//   { layer1: "#222831", layer2: "#393E46", layer3: "#00ADB5", layer4: "#EEEEEE" },
//   { layer1: "#222831", layer2: "#393E46", layer3: "#EEEEEE", layer4: "#00ADB5" },
//   { layer1: "#222831", layer2: "#393E46", layer3: "#00ADB5", layer4: "#EEEEEE" },
//   { layer1: "#222831", layer2: "#393E46", layer3: "#FFD369", layer4: "#EEEEEE" }, // Theme 4 (Selected)
//   { layer1: "#222831", layer2: "#EEEEEE", layer3: "#00ADB5", layer4: "#393E46" },
//   { layer1: "#222831", layer2: "#393E46", layer3: "#00ADB5", layer4: "#EEEEEE" },
//   { layer1: "#F8F8F8", layer2: "#434343", layer3: "#FAEBCD", layer4: "#F7C873" },
//   { layer1: "#F8F6F6", layer2: "#F5D061", layer3: "#2A363B", layer4: "#CF4647" },
// ];

// // ==================== REVIEWS SECTION COMPONENT ====================

// function ReviewsSection({ heading, list }) {
//   const primaryColor = "#E40B53";
  
//   // State for Carousel API and Dots
//   const [api, setApi] = useState(null);
//   const [current, setCurrent] = useState(0);
//   const [count, setCount] = useState(0);

//   // Autoplay Plugin Configuration (3000ms = 3 seconds)
//   const plugin = useRef(
//     Autoplay({ delay: 3000, stopOnInteraction: true })
//   );

//   useEffect(() => {
//     if (!api) {
//       return;
//     }

//     setCount(api.scrollSnapList().length);
//     setCurrent(api.selectedScrollSnap());

//     api.on("select", () => {
//       setCurrent(api.selectedScrollSnap());
//     });
//   }, [api]);

//   return (
//     <section className="py-10 bg-transparent"> 
//       <div className="container mx-auto px-5">
        
//         {/* Heading */}
//         <div className="text-center mb-16">
//           <h3 className="text-3xl md:text-4xl font-bold tracking-tight text-black">
//             {heading}
//           </h3>
//         </div>
        
//         <Carousel
//           setApi={setApi}
//           plugins={[plugin.current]} // Plugin yahan add kiya hai
//           opts={{
//             align: "start",
//             loop: true,
//           }}
//           // Mouse upar aane par ruk jayega, hatne par wapis chalu ho jayega
//           onMouseEnter={plugin.current.stop}
//           onMouseLeave={plugin.current.reset}
//           className="w-full max-w-6xl mx-auto"
//         >
//           <CarouselContent className="-ml-4">
//             {list.map((item, index) => (
//               <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3 pt-4 pb-4">
                
//                 {/* Main Card Container */}
//                 <div className="relative flex flex-col h-full select-none group cursor-pointer">
                  
//                   {/* Top Gray Part */}
//                   <div className="h-24 bg-gray-200 dark:bg-neutral-800 w-full border-b border-gray-200 dark:border-neutral-700 transition-colors duration-300"
//                   style={{
//                     borderTopLeftRadius: '5px', 
//                     borderTopRightRadius: '5px',
//                     borderBottomLeftRadius: '0px',
//                     borderBottomRightRadius: '30px'
//                   }}
//                   ></div>

//                   {/* Avatar */}
//                   <div className="absolute top-12 left-8 z-10">
//                     <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white dark:border-neutral-900 bg-gray-200 flex items-center justify-center shadow-sm">
//                          <User className="w-12 h-12 text-gray-500" />
//                     </div>
//                   </div>

//                   {/* Bottom Pink Part */}
//                   <div 
//                     className="flex-1 p-8 pt-16 rounded-tr-[3rem] rounded-bl-md rounded-br-md relative shadow-lg transition-transform duration-300 group-hover:-translate-y-1"
//                     style={{ 
//                         backgroundColor: primaryColor,
//                         borderTopLeftRadius: '0px', 
//                         borderTopRightRadius: '30px',
//                         borderBottomLeftRadius: '5px',
//                         borderBottomRightRadius: '5px'
//                     }}
//                   >
//                     {/* Review Text */}
//                     <p className="text-white text-[15px] font-mono leading-relaxed mb-6">
//                       "{item.review}"
//                     </p>

//                     {/* Client Info */}
//                     <div className="mt-auto pt-4 border-t border-white/20">
//                       <h4 className="text-white text-lg font-bold font-mono tracking-wide">
//                         {item.client}
//                       </h4>
//                       <p className="text-white/80 text-xs font-mono uppercase tracking-wider mt-1">
//                         {item.via}
//                       </p>
//                     </div>
//                   </div>

//                 </div>
//               </CarouselItem>
//             ))}
//           </CarouselContent>
          
//           {/* Navigation Arrows */}
//           <CarouselPrevious className="hidden md:flex -left-12 border-none bg-[var(--themeColor2)] text-[var(--themeColor4)] hover:bg-gray-300 hover:text-black" />
//           <CarouselNext className="hidden md:flex -right-12 border-none bg-[var(--themeColor2)] text-[var(--themeColor4)] hover:bg-gray-300 hover:text-black" />
//         </Carousel>

//         {/* Dots: Light Gray (#D1D5DB) when inactive */}
//         <div className="flex justify-center flex-wrap gap-2 mt-7 mb-3 max-w-3xl mx-auto">
//             {Array.from({ length: count }).map((_, index) => (
//                 <button
//                     key={index}
//                     onClick={() => api?.scrollTo(index)}
//                     className={`transition-all duration-500 rounded-full ${
//                         current === index ? "w-10 h-3" : "w-3 h-3"
//                     }`}
//                     style={{ 
//                         backgroundColor: current === index ? primaryColor : "#D1D5DB" 
//                     }}
//                     aria-label={`Go to slide ${index + 1}`}
//                 />
//             ))}
//         </div>

//       </div>
//     </section>
//   );
// }

// // ==================== MAIN PAGE COMPONENT ==================== //

// export default function PortfolioPage() {
//   useEffect(() => {
//     const applyTheme = (theme) => {
//       const root = document.documentElement;
//       root.style.setProperty("--themeColor1", theme.layer1);
//       root.style.setProperty("--themeColor2", theme.layer2);
//       root.style.setProperty("--themeColor3", theme.layer3);
//       root.style.setProperty("--themeColor4", theme.layer4);
//     };
//     applyTheme(themes[4]);
//   }, []);

//   return (
//     <div className="portfolio-page bg-transparent">
//       <div id="reviews" className="view-element">
//         <ReviewsSection heading={reviewsData.heading} list={reviewsData.list} />
//       </div>
//     </div>
//   );
// }


"use client";

import React, { useRef } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { User, Star, Quote } from "lucide-react";
import Autoplay from "embla-carousel-autoplay"; 

const reviewsData = {
  heading: "Trusted by Clients",
  list: [
    { 
      client: "Piyush Suneja", 
      via: "Google Review", 
      review: "Top-notch work! Their expert team crafted a winning strategy that skyrocketed our online presence. Transparent communication, impressive results, and exceptional customer service." 
    },
    { 
      client: "Muskaan Arora", 
      via: "Google Review", 
      review: "The experience has been great. The team is cooperative and understands client needs perfectly. Highly satisfied and well recommend." 
    },
    { 
      client: "Alisha Makhija", 
      via: "Google Review", 
      review: "This is one of the best platform for website designing I've ever come across. They give you amazing services in the best possible price. One should definitely consider Webkik." 
    },
    { 
      client: "Yug Sanskriti Nyas", 
      via: "Google Review", 
      review: "Very professional and hard working. His work is just outstanding... Work quality and Website is too good. Keep going and keep growing." 
    },
    { 
      client: "Sehaj Roop Singh", 
      via: "Google Review", 
      review: "Excellent Digital Marketing Work for my Company site. Keep Working like this!" 
    },
    { 
      client: "Wheel Force Centre", 
      via: "Google Review", 
      review: "Excellent Website Development Company based in west delhi." 
    },
    { 
      client: "Harsh Thakral", 
      via: "Google Review", 
      review: "Great company for web development in budget price." 
    },
    { 
      client: "Arunav Roy", 
      via: "Google Review", 
      review: "Best digital marketing service in Rajouri garden." 
    },
    { 
      client: "Arun Thakur", 
      via: "Google Review", 
      review: "Thanku webkik services for great website design." 
    },
    { 
      client: "Shrey Sagar Gulati", 
      via: "Google Review", 
      review: "They are managing my instagram handle undoubtedly i am very happy with their services Would really recommend them to everyone!!" 
    },
    { 
      client: "ARVIND SHARMA", 
      via: "Google Review", 
      review: "Totally Satisfied with their work and commitment, Thumps Up Webkik." 
    },
    { 
      client: "Clubby Vibes", 
      via: "Google Review", 
      review: "Great work and dedicated Team they have!" 
    },
    { 
      client: "Santanu Roy", 
      via: "Google Review", 
      review: "They care for their clients. Best regards." 
    },
    { 
      client: "Vinay Kumar", 
      via: "Google Review", 
      review: "Great Web designing Company." 
    },
    { 
      client: "Praveen Parmar", 
      via: "Google Review", 
      review: "had a great experience with this placement team. They provided proper guidance, helped me prepare for interviews, and supported me throughout the entire process. Their communication was clear and professional. Because of their efforts, I successfully secured a job. Highly recommended for anyone looking for genuine placement assistance." 
    },
    { 
      client: "Ovencharm", 
      via: "Google Review", 
      review: "Had a great experience with this placement team. They provided proper guidance, helped me prepare for interviews, and supported me throughout the entire process. Their communication was clear and professional. Because of their efforts, I successfully secured a job. Highly recommended for anyone looking for genuine placement assistance." 
    },
    { 
      client: "Rahul Chadha", 
      via: "Google Review", 
      review: "Highly recommended, they developed my E-commerce Website and provided great support throughout." 
    },
    { 
      client: "Tipsy Fashions Private Limited (Tipsy)", 
      via: "Google Review", 
      review: "They have done great job in handling our website , Social media & Performance marketing." 
    },
    { 
      client: "Tipsy Fashions Private Limited (Tipsy)", 
      via: "Google Review", 
      review: "They have done great job in handling our website , Social media & Performance marketing." 
    }
  ],
};

export default function ReviewsSection() {
  const plugin = useRef(
    Autoplay({ delay: 4000, stopOnInteraction: true })
  );

  return (
    <section className=" relative z-10 overflow-hidden bg-transparent font-mono">
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 text-neutral-900 dark:text-white">
            Client <span className="text-[#EA0B60]">Stories</span>
          </h2>
          <p className="text-sm md:text-base text-neutral-500 dark:text-neutral-400 max-w-xl mx-auto">
            Real feedback from people who trust Webkik.
          </p>
        </div>
        
        <Carousel
          plugins={[plugin.current]}
          opts={{ align: "start", loop: true }}
          onMouseEnter={plugin.current.stop}
          onMouseLeave={plugin.current.reset}
          className="w-full max-w-7xl mx-auto"
        >
          <CarouselContent className="-ml-4 items-stretch">
            {reviewsData.list.map((item, index) => (
              <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                
                <div className="h-full bg-white dark:bg-neutral-900/80 border border-neutral-200 dark:border-neutral-800 p-6 rounded-xl shadow-sm hover:shadow-md hover:border-[#EA0B60]/30 transition-all duration-300 flex flex-col relative group backdrop-blur-sm">
                  
                  <Quote className="absolute top-5 right-5 w-8 h-8 text-neutral-100 dark:text-neutral-800 group-hover:text-[#EA0B60]/10 transition-colors" />

                  <div className="flex gap-0.5 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} fill="#EA0B60" className="text-[#EA0B60]" />
                    ))}
                  </div>

                  <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed mb-6 flex-grow line-clamp-4">
                    "{item.review}"
                  </p>

                  <div className="flex items-center gap-3 mt-auto pt-4 border-t border-neutral-100 dark:border-neutral-800">
                    <div className="w-10 h-10 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-neutral-500 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-700">
                      <User size={18} />
                    </div>
                    <div>
                      <h4 className="font-bold text-neutral-900 dark:text-white text-sm">
                        {item.client}
                      </h4>
                      <p className="text-[10px] text-[#EA0B60] font-bold uppercase tracking-wider">
                        {item.via}
                      </p>
                    </div>
                  </div>

                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          
        </Carousel>

      </div>
    </section>
  );
}