import { InfiniteSlider } from "./infinite-slider";

export default function LogoCloud() {
  const logos = [
    { name: "Essentia", src: "/essentia-environments.webp", h: "h-8 md:h-10" },
    { name: "QS Gulf", src: "/QSZ-logo-for-web-02.png", h: "h-9 md:h-11" },
    // { name: "Essentia Home", src: "/essenstia_homes_logo_black.avif", h: "h-14 md:h-18" },
    { name: "Shyn", src: "/shyn-logo.png", h: "h-14 md:h-18  " },
    { name: "Renascent", src: "/a-Photoroom.webp", h: "h-9 md:h-11" },
    { name: "Krish's Indian Bistro", src: "/krish-bistro-logo.png", h: "h-9 md:h-16" },
    { name: "Evolved Hair", src: "https://evolvedhairindia.com/wp-content/uploads/2024/10/Final-Logo-08-1-1.svg", h: "h-9 md:h-12", g: "grayscale", bg: "bg-neutral-800", p: "p-2" },
    { name: "Manmayi India", src: "/manmayi-logo.webp", h: "h-16 md:h-26" },
    // { name: "Anuvridhi", src: "https://anuvridhi.org/wp-content/uploads/2025/04/logo-1-1.webp", h: "h-10 md:h-12" },
    { name: "Owner", src: "/7e176826-58dc-4c1a-8abb-af1f0e6cebac.webp", h: "h-9 md:h-11" },
    { name: "House Of Ring", src: "/house-of-rings-logo.png", h: "h-14 md:h-18" },
    { name: "Peace Himalayas", src: "/cropped-Untitled-design-2.png", h: "h-11 md:h-14" },
        { name: "Rosepetal", src: "/rosepetal-logo.png", h: "h-12 md:h-16", p: "p-2" },
        { name: "Foreman", src: "/foreman.png", h: "h-12 md:h-16" },
    { name: "Tipsy", src: "/Tipsy_Logo.avif", h: "h-12 md:h-16" },
    { name: "Virtue Eyewear", src: "/logo-Photoroom.webp", h: "h-16 md:h-24" },
    { name: "DMC Global", src: "/images.png.bv.webp", h: "h-14 md:h-18" },
    // { name: "Dobaaraa", src: "https://dobaaraa.com/wp-content/uploads/2025/08/dobaarra-logo-Photoroom-2.webp", h: "h-16 md:h-26" },
    { name: "Citiglass", src: "/citi-glass-1.webp", h: "h-14 md:h-19" },
    { name: "Vikrida", src: "/logo_1_large.avif", h: "h-14 md:h-18" },
    { name: "Dhaagabygeet", src: "/IMG_6159.avif", h: "h-16 md:h-28" },
    { name: "Rubber", src: "/rubber.png", h: "h-12 md:h-14" },
    { name: "Sky Digital Service", src: "/sky_logo_default.png", h: "h-16 md:h-25" },
    { name: "Divine", src: "/divine.webp", h: "h-14 md:h-18" },
    { name: "Mesh", src: "/mesh.avif", h: "h-16 md:h-24" },
    { name: "Mister Gulati Bakers", src: "/bakers.webp", h: "h-16 md:h-32"},
    // { name: "Oven Charm Bakery", src: "/ovencharm.webp", h: "h-16 md:h-24" },
    { name: "RFGenie", src: "/rf-genie.webp", h: "h-14 md:h-20  " },
    // { name: "ROhan Indian", src: "https://rohansindianbistro.com/wp-content/uploads/2023/11/ROHAN_INDIAN_BISTRO_LOGO-removebg-preview-e1747348738458.png", h: "-h-5 md:-h-8" },
    
  ];

  return (
    <section className="relative overflow-hidden py-14  md:py-16 border-y border-neutral-100 dark:border-neutral-800/50">
      <div className="relative m-auto max-w-7xl px-4 md:px-6">
        
        <div className="text-center mb-8">
            <span className="px-3 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 text-[10px] md:text-xs font-bold tracking-widest uppercase shadow-sm border border-neutral-200 dark:border-neutral-700">
              Trusted by Industry Leaders
            </span>
        </div>

        <div 
            className="relative w-full overflow-hidden"
            style={{
                maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
                WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
            }}
        >
            <InfiniteSlider speedOnHover={50} speed={70} gap={40}>
              {logos.map((logo, index) => (
                <div key={index} className="flex items-center justify-center px-6 group">
                  <div className="relative w-fit transition-all duration-300 ease-in-out hover:scale-110 cursor-pointer">
                    <img
                      className={`mx-auto ${logo.h} ${logo.g} ${logo.bg} ${logo.p} w-auto object-contain 
                        opacity-80 dark:opacity-70 
                        filter hover:filter-none hover:opacity-100
                        transition-all duration-500`} 
                      src={logo.src}
                      alt={`${logo.name} Logo`}
                    />
                  </div>
                </div>
              ))}
            </InfiniteSlider>
        </div>
      </div>
    </section>
  );
}