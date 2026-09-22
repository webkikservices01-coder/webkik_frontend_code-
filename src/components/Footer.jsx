import React from 'react';
import { Instagram, Linkedin, Facebook, Twitter, MapPin, Mail, Phone } from 'lucide-react';
import Link from "@/shims/next-link";

const Footer = () => {

  const companyLinks = [
    { name: 'About us', href: '/about-us' },
    // { name: 'Our Work', href: '/#projects' },
    { name: 'Career', href: '/career-page'},
    { name: 'Company profile', href: '/companyprofile' },
    { name: 'Projects', href: '/projects' },
    { name: 'Blogs', href: '/blogs' },
    { name: 'Privacy Policy', href: '/privacy-policy' },
  ];

  const serviceLinks = [
    { name: 'UI/UX Design', href: '/ui-ux-design' },
    { name: 'Web Development', href: '/web-development' },
    { name: 'App Development', href: '/mobile-app-development' },
    { name: 'SEO', href: '/seo' },
     { name: 'Social Media Marketing', href: '/social-media-marketing' },
    { name: 'Performance Marketing', href: '/performance-marketing' },

  ];

  const partners = [
    { name: 'Google Ads', logo: '/associatepartner/google-ads.png' },
    { name: 'Shopify', logo: '/associatepartner/logos_shopify.webp' },
    { name: 'Hostinger', logo: '/hostinger.png' },
    { name: 'Anantyaai', logo: '/associatepartner/Anantyaai.webp' },
  ];

  // 👇 SOCIAL LINKS YAHAN ADD KIYE HAIN
  const socialLinks = [
    { icon: Instagram, label: "Webkik on Instagram", href: "https://www.instagram.com/webkik_services/?hl=en" },
    { icon: Linkedin, label: "Webkik on LinkedIn", href: "https://in.linkedin.com/company/webkik-services" },
    // { icon: Twitter, href: "https://twitter.com/" },
    { icon: Facebook, label: "Webkik on Facebook", href: "https://www.facebook.com/webkikservices/" },
  ];

  return (
    <footer className="relative bg-gradient-to-b from-[#E30A5C] to-[#bd0643] overflow-hidden text-white pt-8 md:pt-10 md:px-20 font-sans">

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>

      <div className="relative z-10 container mx-auto px-6 md:px-0">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-8">

          {/* Column 1: Logo & Social */}
          <div className="space-y-3">
            <Link href="/" className="inline-block bg-white p-4 rounded-2xl shadow-xl shadow-black/5 transition-transform hover:scale-105 cursor-pointer">
  <img loading="lazy" decoding="async"
    src="/logo.png"
    alt="WEBKIK"
    className="h-8 md:h-10 w-auto object-contain"
  />
</Link>
            <p className="text-white/80 text-sm leading-relaxed max-w-xs">
              We create exciting digital experiences that help businesses grow and succeed in the modern digital world.
            </p>

            {/* <div>
            <h3 className="text-[12px] font-bold uppercase tracking-widest text-white mb-3">Official Partners</h3>
               <div className="flex flex-wrap gap-3">
                  {partners.map((partner, i) => (
                    // Added 'w-fit' so the box shrinks to fit the image
                    <div key={i} className="flex items-center justify-center bg-white/10 p-2 rounded-lg backdrop-blur-sm w-fit transition-colors">
                       <img loading="lazy" decoding="async" 
                          src={partner.logo} 
                          alt={partner.name} 
                          className="h-8 w-auto object-contain drop-shadow-[0_0px_20px_white]" 
                       />
                    </div>
                  ))}
               </div>
            </div> */}

            <div className="pt-2 mt-6 border-t border-white/20">
              {/* SOCIAL ICONS WITH LINKS */}
              <div className="flex gap-3 pt-2">
                {socialLinks.map((item, index) => (
                  <a
                    key={index}
                    href={item.href}
                    aria-label={item.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group p-2 bg-white/10 rounded-xl hover:bg-white hover:text-[#E30A5C] transition-all duration-300 hover:-translate-y-1 shadow-lg shadow-transparent hover:shadow-black/10"
                  >
                    <item.icon size={15} className="group-hover:scale-110 transition-transform" />
                  </a>
                ))}
              </div>
            </div>





            {/* Copyright Section positioned under logo column for desktop layout match */}

          </div>

          {/* Column 2: Services */}
          <div className="space-y-3">
            <h2 className="font-bold text-base tracking-wide">Services</h2>
            <ul className="space-y-2 text-white/80 font-medium">
              {serviceLinks.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="group flex items-center gap-2 hover:text-white transition-colors duration-200">
                    <span className="h-1 w-1 bg-white/50 rounded-full group-hover:w-2 group-hover:bg-white transition-all"></span>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Information */}
          <div className="space-y-4">
            <h2 className="font-bold text-base tracking-wide">Information</h2>
            <ul className="space-y-2 text-white/80 font-medium">
              {companyLinks.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Partners */}
          <div className="space-y-4">
            <h2 className="font-bold text-base tracking-wide">Contact</h2>
            <div className="space-y-4 text-white/80 font-medium text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="shrink-0 mt-1 text-white/60" size={18} />
                <p className="leading-relaxed">
                  WZ-52, Second Floor,<br />
                  Near Pillar No-432,<br />
                  Tagore Garden, Delhi, 110027
                </p>
              </div>
              
              <div className="flex items-center gap-3">
                <Mail className="shrink-0 text-white/60" size={18} />
                <Link href="mailto:hello@webkik.co.in" className="hover:text-white hover:underline decoration-2 underline-offset-4 transition-all">
                  hello@webkik.co.in
                </Link>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="shrink-0 text-white/60" size={18} />
                <Link href="tel:+919868698698" className="hover:text-white hover:underline decoration-2 underline-offset-4 transition-all">
                  +91 9868-698-698
                </Link>
              </div>
            </div>

            {/* --- OFFICIAL PARTNERS SECTION (Compact Boxes) --- */}
            <div className="pt-3 mt-6 pb-10 md:pb-2 overflow-hidden">

    <div className="relative flex w-full overflow-hidden">
      {/* Marquee Animation CSS */}
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 15s linear infinite;
        }
        /* Hover karne par marquee ruk jayega (Optional but good for UI) */
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}} />

      {/* Marquee Track */}
     <div className="pt-3 mt-6 pb-10 md:pb-2 border-t border-white/20 overflow-hidden">
    <h3 className="text-[11px] font-bold uppercase tracking-widest text-white/70 mb-4">
      PARTNER WITH 
    </h3>

    <div className="relative flex w-full overflow-hidden group">
      {/* Marquee Animation CSS */}
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes marquee {
          0% { transform: translateX(0); }
          /* -50% par exact half content scroll ho jayega aur bina jhatke ke reset hoga */
          100% { transform: translateX(-50%); } 
        }
        .animate-marquee {
          /* 20s ko kam ya jyada karke speed adjust kar sakte ho */
          animation: marquee 20s linear infinite;
          display: flex;
          width: max-content;
        }
        .group:hover .animate-marquee {
          animation-play-state: paused;
        }
      `}} />

      {/* Marquee Track */}
      <div className="animate-marquee gap-3 md:gap-4">
        {/* Agar partners kam hain, toh bhi screen poori bharne ke liye 4 baar spread kiya hai */}
        {[...partners, ...partners, ...partners, ...partners].map((partner, i) => (
          <div 
  key={i} 
  className="flex items-center justify-center bg-white px-2 py-1 md:px2 md:py-2 rounded-xl shadow-sm w-fit shrink-0 transition-transform duration-300 hover:scale-105"
>
  <img loading="lazy" decoding="async"
    src={partner.logo}
    alt={partner.name}
    // h-7 se h-12 kar diya (mobile) aur h-9 se h-16 (desktop)
    className="h-8 md:h-10 w-auto object-contain"
  />
</div>
        ))}
      </div>
    </div>
  </div>
    </div>
  </div>  

          </div>
        </div>
        <div className="text-[11px] text-white shadow-sm  text-center">
                <p>© {new Date().getFullYear()} Webkik Services. All rights reserved.</p>
              </div>
      </div>

      {/* BIG BOTTOM TEXT */}
      <div className="absolute bottom-0 left-0 right-0 mb-5 flex justify-center items-end leading-none overflow-hidden pointer-events-none select-none z-0">
        <div aria-hidden="true"
          className="text-[16vw] md:text-[7rem] mt-[30px] font-black text-white/30 tracking-tighter leading-[0.75] translate-y-[10%] md:translate-y-[15%]"
          style={{
            textShadow: '0px 4px 15px rgba(0,0,0,0.25)',
            maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 50%, rgba(0,0,0,0.5) 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 50%, rgba(0,0,0,0) 100%)'
          }}
        >
          WEBKIK
        </div>
      </div>

    </footer>
  )
}

export default Footer;






// 'use client';

// import React, { useState, useEffect } from 'react';
// import { 
//   Linkedin, 
//   Instagram, 
//   Twitter 
// } from 'lucide-react';

// const App = () => {
//   const [year, setYear] = useState(null);

//   useEffect(() => {
//     setYear(new Date().getFullYear());
//   }, []);

//   const FooterLink = ({ href, children }) => (
//     <li>
//       <a 
//         href={href} 
//         className="text-gray-400 text-sm hover:text-white transition-all duration-300 block hover:translate-x-2"
//       >
//         {children}
//       </a>
//     </li>
//   );

//   return (
//     /* PREMIUM DARK GRADIENT: Black to Deep Pink */
//     <footer className="relative w-full overflow-hidden bg-[#050505] text-white pt-24 pb-12 px-6 lg:px-20 font-sans">
      
//       {/* 1. Subtle Gradient Overlay - Niche pinkish glow ke liye */}
//       <div className="absolute bottom-0 left-0 w-full h-[500px] bg-gradient-to-t from-[#E30A5C]/20 to-transparent pointer-events-none"></div>
      
//       {/* 2. Abstract Glow - Premium look ke liye */}
//       <div className="absolute -bottom-20 -right-20 w-[400px] h-[400px] bg-[#E30A5C]/10 blur-[120px] rounded-full"></div>

//       <div className="relative z-10 max-w-7xl mx-auto">
        
//         {/* Top Section */}
//         <div className="flex flex-col lg:flex-row justify-between items-start mb-24 gap-12">
//           <div className="max-w-md">
//             {/* Logo area - White background for logo contrast */}
//             <div className="inline-block bg-white/5 backdrop-blur-md p-4 rounded-2xl border border-white/10 mb-6">
//                <img
//                 src="/logo.png"
//                 alt="WEBKIK"
//                 className="h-10 w-auto object-contain brightness-200"
//               />
//             </div>
//             <p className="text-gray-400 text-base leading-relaxed">
//               We craft high-performance digital experiences. 
//               Pushing boundaries through code, design, and strategy.
//             </p>
//           </div>

//           {/* Newsletter / CTA */}
//           <div className="flex flex-col gap-4">
//             <span className="text-[10px] uppercase tracking-[0.3em] text-[#E30A5C] font-bold">Stay Updated</span>
//             <div className="flex bg-white/5 border border-white/10 rounded-full p-1 pl-6 focus-within:border-[#E30A5C]/50 transition-all">
//               <input 
//                 type="email" 
//                 placeholder="Your email" 
//                 className="bg-transparent border-none outline-none text-sm w-48 lg:w-64"
//               />
//               <button className="bg-[#E30A5C] hover:bg-[#ff1a75] px-6 py-3 rounded-full text-xs font-bold uppercase transition-all active:scale-95">
//                 Subscribe
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Links Grid */}
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-24">
//           {[
//             { title: 'Expertise', links: ['UI/UX Design', 'Branding', 'Web Development', 'App Dev'] },
//             { title: 'Growth', links: ['SEO Optimization', 'Performance Marketing', 'Social Media'] },
//             { title: 'Company', links: ['About Us', 'Our Process', 'Careers', 'Blog'] },
//             { title: 'Connect', isContact: true }
//           ].map((col, i) => (
//             <div key={i}>
//               <h4 className="text-xs font-bold mb-8 uppercase tracking-[0.2em] text-white/50">
//                 {col.title}
//               </h4>
//               {col.isContact ? (
//                 <div className="space-y-3">
//                   <a href="mailto:hello@webkik.com" className="text-lg font-medium hover:text-[#E30A5C] transition-colors">
//                     hello@webkik.com
//                   </a>
//                   <div className="flex gap-4">
//                     {[Linkedin, Instagram, Twitter].map((Icon, idx) => (
//                       <a key={idx} href="#" className="p-3 bg-white/5 rounded-full border border-white/10 hover:bg-[#E30A5C] hover:border-[#E30A5C] transition-all group">
//                         <Icon size={18} className="group-hover:scale-110 transition-transform" />
//                       </a>
//                     ))}
//                   </div>
//                 </div>
//               ) : (
//                 <ul className="space-y-4">
//                   {col.links.map((link, j) => (
//                     <FooterLink key={j} href="#">{link}</FooterLink>
//                   ))}
//                 </ul>
//               )}
//             </div>
//           ))}
//         </div>

//         {/* Bottom Bar */}
//         <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
//           <p className="text-[10px] text-gray-500 font-sans uppercase tracking-widest">
//             &copy; {year || '2026'} Webkik Studio. All Rights Reserved.
//           </p>
//           <div className="flex gap-8 text-[10px] uppercase tracking-widest text-gray-500">
//             <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
//             <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
//           </div>
//         </div>

//       </div>
//     </footer>
//   );
// };

// export default App;