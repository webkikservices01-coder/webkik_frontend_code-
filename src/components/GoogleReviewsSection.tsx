"use client";

import { useEffect, useRef, useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import Autoplay from "embla-carousel-autoplay";

const GOOGLE_REVIEW_URL = "https://share.google/C0hTSvU0m497XQdkA";
const RATING = 4.8;

// Same verified Google reviews already used in the "Client Stories" section on the homepage
// (src/components/ReviewSection.jsx) — reused here so this section only ever shows real,
// already-vetted client feedback instead of new/unverified copy.
const reviews: { client: string; review: string }[] = [
  { client: "Piyush Suneja", review: "Top-notch work! Their expert team crafted a winning strategy that skyrocketed our online presence. Transparent communication, impressive results, and exceptional customer service." },
  { client: "Muskaan Arora", review: "The experience has been great. The team is cooperative and understands client needs perfectly. Highly satisfied and well recommend." },
  { client: "Alisha Makhija", review: "This is one of the best platform for website designing I've ever come across. They give you amazing services in the best possible price. One should definitely consider Webkik." },
  { client: "Yug Sanskriti Nyas", review: "Very professional and hard working. His work is just outstanding... Work quality and Website is too good. Keep going and keep growing." },
  { client: "Sehaj Roop Singh", review: "Excellent Digital Marketing Work for my Company site. Keep Working like this!" },
  { client: "Wheel Force Centre", review: "Excellent Website Development Company based in west delhi." },
  { client: "Shrey Sagar Gulati", review: "They are managing my instagram handle undoubtedly i am very happy with their services Would really recommend them to everyone!!" },
  { client: "ARVIND SHARMA", review: "Totally Satisfied with their work and commitment, Thumps Up Webkik." },
  { client: "Rahul Chadha", review: "Highly recommended, they developed my E-commerce Website and provided great support throughout." },
  { client: "Tipsy Fashions Private Limited (Tipsy)", review: "They have done great job in handling our website, Social media & Performance marketing." },
  { client: "Santanu Roy", review: "They care for their clients. Best regards." },
  { client: "Arun Thakur", review: "Thanku webkik services for great website design." },
];

const avatarColors = ["#EA0B60", "#0EA5E9", "#F59E0B", "#22C55E", "#8B5CF6", "#EF4444", "#0D9488", "#D946EF"];

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.9 32.6 29.4 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.1 8 3l6-6C34.5 6.1 29.5 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.7-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.6 15.5 18.9 12 24 12c3.1 0 5.8 1.1 8 3l6-6C34.5 6.1 29.5 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.6 26.7 36 24 36c-5.3 0-9.8-3.4-11.3-8.1l-6.6 5.1C9.6 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-1 2.9-3 5.3-5.6 6.8l6.2 5.2C39.9 37.2 44 31.5 44 24c0-1.3-.1-2.7-.4-3.5z" />
    </svg>
  );
}

function Stars({ size = 14 }: { size?: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star key={i} size={size} fill="#FBBC05" className="text-[#FBBC05]" />
      ))}
    </div>
  );
}

export default function GoogleReviewsSection() {
  const plugin = useRef(Autoplay({ delay: 4000, stopOnInteraction: true }));
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!api) return;
    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap());
    const onSelect = () => setCurrent(api.selectedScrollSnap());
    api.on("select", onSelect);
    api.on("reInit", onSelect);
    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api]);

  return (
    <section className="relative z-10 py-16 md:py-20 overflow-hidden">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-[#EA0B60]">
            <span className="h-px w-6 bg-[#EA0B60]" aria-hidden="true" />
            Google Reviews
            <span className="h-px w-6 bg-[#EA0B60]" aria-hidden="true" />
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 dark:text-white">
            What Clients Across Delhi NCR Say About Webkik
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-sm md:text-base text-muted-foreground">
            Feedback from businesses and founders Webkik has built websites, apps and brands for —
            straight off our Google Business Profile.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-5 mb-10 pb-6 border-b border-neutral-200 dark:border-neutral-800">
          <div className="flex items-center gap-3">
            <GoogleIcon className="w-8 h-8 shrink-0" />
            <span className="text-3xl font-bold text-neutral-900 dark:text-white">{RATING}</span>
            <div className="flex flex-col">
              <Stars />
              <span className="text-xs text-muted-foreground font-medium">Google Rating</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={GOOGLE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#EA0B60] hover:bg-[#c8094f] text-white text-sm font-semibold px-5 py-2.5 transition-colors shadow-sm"
            >
              <GoogleIcon className="w-4 h-4" />
              Read on Google
            </a>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous reviews"
                onClick={() => api?.scrollPrev()}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EA0B60] text-white shadow-sm transition-transform hover:scale-105 hover:bg-[#c8094f] active:scale-95"
              >
                <ArrowLeft size={16} />
              </button>
              <button
                type="button"
                aria-label="Next reviews"
                onClick={() => api?.scrollNext()}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EA0B60] text-white shadow-sm transition-transform hover:scale-105 hover:bg-[#c8094f] active:scale-95"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

        <Carousel
          setApi={setApi}
          plugins={[plugin.current]}
          opts={{ align: "start", loop: true }}
          onMouseEnter={plugin.current.stop}
          onMouseLeave={plugin.current.reset}
          className="w-full"
        >
          <CarouselContent className="-ml-4 items-stretch">
            {reviews.map((r, i) => (
              <CarouselItem key={i} className="pl-4 md:basis-1/2 lg:basis-1/3">
                <div className="h-full flex flex-col bg-white dark:bg-neutral-900/80 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-[#EA0B60]/30 transition-all duration-300">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-11 h-11 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0"
                        style={{ backgroundColor: avatarColors[i % avatarColors.length] }}
                      >
                        {initials(r.client)}
                      </div>
                      <div>
                        <p className="font-bold text-sm text-neutral-900 dark:text-white leading-tight">{r.client}</p>
                        <p className="text-xs text-muted-foreground">Google Review</p>
                      </div>
                    </div>
                    <GoogleIcon className="w-5 h-5 shrink-0" />
                  </div>
                  <Stars size={13} />
                  <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed flex-grow line-clamp-5">
                    &ldquo;{r.review}&rdquo;
                  </p>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>

        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: count }).map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => api?.scrollTo(i)}
              className="rounded-full transition-all duration-300"
              style={{
                width: current === i ? 24 : 8,
                height: 8,
                backgroundColor: current === i ? "#EA0B60" : "#D4D4D8",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
