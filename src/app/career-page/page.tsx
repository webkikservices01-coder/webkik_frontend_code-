// "use client";

// import React, { useState } from "react";
// import { motion } from "framer-motion";
// import emailjs from "@emailjs/browser"; // Import EmailJS
// import { 
//   Briefcase, CheckCircle2, Zap, Coffee, 
//   Monitor, ShieldCheck, ArrowRight, UploadCloud, Clock, Loader2 ,GraduationCap
// } from "lucide-react";
// import { Button } from "@/components/ui/button"; 
// import { useTheme } from "next-themes";
// import HeroNavbar from "@/components/HeroNavbar";
// import Footer from "@/components/Footer";

// // Animation settings
// const fadeInUp = {
//   hidden: { opacity: 0, y: 30 },
//   visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
// };

// const FEATURES = [
//   { title: "Great Culture", desc: "Collaborative and friendly environment.", icon: <Monitor className="text-blue-500"/> },
//   { title: "Flexible Hours", desc: "Focus on output, not hours.", icon: <Coffee className="text-orange-500"/> },
//   { title: "High Growth", desc: "Work on enterprise-level projects.", icon: <Zap className="text-[#E30A5C]"/> },
//   { 
//     title: "Mentorship & Learning", // <-- Yeh change kiya hai
//     desc: "Direct access to seniors & premium courses.", 
//     icon: <GraduationCap className="text-green-500"/> // Health wala icon hata diya
//   },
// ];

// const JOB_ROLES = [
//   "Web Developer",
//   "Full Stack Developer",
//   "Wordpress / Shopify Developer",
//   "SEO",
//   "UI/UX Designer",
//   "Graphic Designer"
// ];

// const EMPLOYMENT_TYPES = [
//   "Internship",
//   "Full Time"
// ];

// export default function CareerPage() {
//   const { theme } = useTheme();
//   const isDark = theme === "dark";
  
//   // Loading State add kiya hai
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     role: "", 
//     type: "", 
//     portfolio: "",
//     message: ""
//   });

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setIsSubmitting(true); // Loading start

//     // --- EMAILJS CONFIGURATION ---
//     // Yahan apni IDs replace karein
//     // const SERVICE_ID = "YOUR_SERVICE_ID"; 
//     // const TEMPLATE_ID = "YOUR_TEMPLATE_ID";
//     // const PUBLIC_KEY = "YOUR_PUBLIC_KEY";

//     const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
//     const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID_CAREER;
//     const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

//     // Data jo email me jayega
//     const templateParams = {
//       from_name: formData.name,
//       from_email: formData.email,
//       role: formData.role,
//       type: formData.type,
//       portfolio: formData.portfolio,
//       message: formData.message,
//     };

//     emailjs
//       .send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY)
//       .then(
//         (response) => {
//           console.log("SUCCESS!", response.status, response.text);
//           alert("Application Submitted Successfully! We will contact you soon.");
          
//           // Form Reset
//           setFormData({
//             name: "",
//             email: "",
//             role: "",
//             type: "",
//             portfolio: "",
//             message: ""
//           });
//           setIsSubmitting(false); // Loading stop
//         },
//         (error) => {
//           console.log("FAILED...", error);
//           alert("Something went wrong. Please try again later.");
//           setIsSubmitting(false); // Loading stop
//         }
//       );
//   };

//   return (
//     <main className="min-h-screen relative overflow-x-hidden font-sans bg-white dark:bg-neutral-950 selection:bg-[#E30A5C] selection:text-white">
      
//       {/* Background Grid */}
//       <div
//         className={`fixed inset-0 opacity-[0.04] ${
//           isDark ? "opacity-[0.08]" : "opacity-[0.04]"
//         } pointer-events-none z-[0]`}
//         style={{
//           backgroundImage: `linear-gradient(${
//             isDark ? "#fff" : "#000"
//           } 1px, transparent 1px), linear-gradient(90deg, ${
//             isDark ? "#fff" : "#000"
//           } 1px, transparent 1px)`,
//           backgroundSize: "10px 10px",
//           transition: "background-position 0.1s ease-out",
//         }}
//       />

//       <div className="absolute inset-0 grid grid-cols-12 grid-rows-6 pointer-events-none z-[0]">
//         <div className="col-start-3 row-span-full w-[1px] h-full bg-neutral-800 dark:bg-neutral-200 opacity-[0.1] hidden md:block"></div>
//         <div className="col-start-11 row-span-full w-[1px] h-full bg-neutral-800 dark:bg-neutral-200 opacity-[0.1] hidden md:block"></div>
//       </div>

//       <HeroNavbar />

//       {/* ---------------- SECTION 1: WHY WEBKIK (Hero) ---------------- */}
//       <section className="relative pt-32 pb-16 px-4 md:px-8 max-w-7xl mx-auto z-10">
//         <motion.div 
//           initial="hidden" animate="visible" variants={fadeInUp}
//           className="text-center mb-16"
//         >
//           <span className="px-3 py-1 rounded-full bg-pink-50 dark:bg-pink-900/30 border border-pink-200 dark:border-pink-800 text-[#E30A5C] text-[10px] font-bold tracking-widest uppercase mb-6 inline-flex items-center gap-2">
//             <span className="w-1.5 h-1.5 rounded-full bg-[#E30A5C] animate-pulse"/> Join The Revolution
//           </span>
//           <h1 className="text-4xl md:text-6xl font-black text-neutral-900 dark:text-white mb-6">
//             Why Build With <span className="text-[#E30A5C]">Webkik?</span>
//           </h1>
//           <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
//             We are not just a service company. We are a tech lab. 
//             Join us to build high-performance systems, not just websites.
//           </p>
//         </motion.div>

//         {/* Benefits Grid */}
//         <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
//           {FEATURES.map((feat, i) => (
//              <motion.div 
//                key={i}
//                initial={{ opacity: 0, y: 20 }}
//                whileInView={{ opacity: 1, y: 0 }}
//                transition={{ delay: i * 0.1 }}
//                className="p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-[#E30A5C] transition-colors group"
//              >
//                 <div className="w-10 h-10 bg-white dark:bg-black rounded-lg flex items-center justify-center mb-4 shadow-sm border border-neutral-200 dark:border-neutral-800 group-hover:scale-110 transition-transform">
//                   {feat.icon}
//                 </div>
//                 <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-1">{feat.title}</h3>
//                 <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">{feat.desc}</p>
//              </motion.div>
//           ))}
//         </div>
//       </section>

//       {/* ---------------- SECTION 2: APPLY FORM ---------------- */}
//       <section className="py-20 px-4 md:px-8 border-t border-neutral-100 dark:border-neutral-900 bg-transparent dark:bg-neutral-950 relative z-10">
//         <div className="max-w-3xl mx-auto">
          
//           <div className="text-center mb-10">
//             <h2 className="text-3xl font-black text-neutral-900 dark:text-white mb-2">Ready to Apply?</h2>
//             <p className="text-neutral-500 text-sm">Fill out the form below. We usually reply within 24 hours.</p>
//           </div>

//           <motion.form 
//             initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
//             onSubmit={handleSubmit}
//             className="bg-neutral-50 dark:bg-neutral-900 p-6 md:p-8 rounded-3xl border border-neutral-200 dark:border-neutral-800 shadow-2xl relative overflow-hidden"
//           >
//             {/* Decorative Element */}
//             <div className="absolute top-0 right-0 w-32 h-32 bg-[#E30A5C]/10 blur-[50px] rounded-full pointer-events-none" />

//             <div className="grid md:grid-cols-2 gap-6 mb-6">
//               {/* Name */}
//               <div className="space-y-2">
//                 <label className="text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Full Name</label>
//                 <input 
//                   required type="text" name="name" placeholder="John Doe" value={formData.name}
//                   className="w-full bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#E30A5C] transition-all"
//                   onChange={handleChange}
//                 />
//               </div>

//               {/* Email */}
//               <div className="space-y-2">
//                 <label className="text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Email Address</label>
//                 <input 
//                   required type="email" name="email" placeholder="john@example.com" value={formData.email}
//                   className="w-full bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#E30A5C] transition-all"
//                   onChange={handleChange}
//                 />
//               </div>
//             </div>

//             <div className="grid md:grid-cols-2 gap-6 mb-6">
//                 {/* 1. Select Position */}
//                 <div className="space-y-2">
//                     <label className="text-xs font-bold uppercase tracking-wider text-[#E30A5C] flex items-center gap-2">
//                         Select Position <CheckCircle2 className="w-3 h-3"/>
//                     </label>
//                     <div className="relative">
//                         <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400"/>
//                         <select 
//                         required name="role" value={formData.role}
//                         className="w-full bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-3 pl-10 text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-[#E30A5C] transition-all cursor-pointer text-neutral-700 dark:text-neutral-200"
//                         onChange={handleChange}
//                         >
//                         <option value="" disabled>-- Role --</option>
//                         {JOB_ROLES.map((role, index) => (
//                             <option key={index} value={role}>{role}</option>
//                         ))}
//                         </select>
//                         <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
//                         <ArrowRight className="w-4 h-4 text-neutral-400 rotate-90"/>
//                         </div>
//                     </div>
//                 </div>

//                 {/* 2. Select Type (Internship/Full Time) */}
//                 <div className="space-y-2">
//                     <label className="text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 flex items-center gap-2">
//                         Employment Type
//                     </label>
//                     <div className="relative">
//                         <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400"/>
//                         <select 
//                         required name="type" value={formData.type}
//                         className="w-full bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-3 pl-10 text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-[#E30A5C] transition-all cursor-pointer text-neutral-700 dark:text-neutral-200"
//                         onChange={handleChange}
//                         >
//                         <option value="" disabled>-- Type --</option>
//                         {EMPLOYMENT_TYPES.map((type, index) => (
//                             <option key={index} value={type}>{type}</option>
//                         ))}
//                         </select>
//                         <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
//                         <ArrowRight className="w-4 h-4 text-neutral-400 rotate-90"/>
//                         </div>
//                     </div>
//                 </div>
//             </div>

//             {/* Portfolio Link */}
//             <div className="space-y-2 mb-6">
//               <label className="text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Portfolio / GitHub / Resume Link</label>
//               <div className="relative">
//                 <UploadCloud className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400"/>
//                 <input 
//                   type="url" name="portfolio" placeholder="https://github.com/yourusername" value={formData.portfolio}
//                   className="w-full bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-3 pl-10 text-sm focus:outline-none focus:ring-2 focus:ring-[#E30A5C] transition-all"
//                   onChange={handleChange}
//                 />
//               </div>
//             </div>

//             {/* Message */}
//             <div className="space-y-2 mb-8">
//               <label className="text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Why should we hire you?</label>
//               <textarea 
//                 rows={4} name="message" placeholder="Tell us about your skills and experience..." value={formData.message}
//                 className="w-full bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#E30A5C] transition-all resize-none"
//                 onChange={handleChange}
//               />
//             </div>

//             {/* Submit Button with Loader */}
//             <Button 
//               disabled={isSubmitting}
//               className="w-full h-12 bg-[#E30A5C] hover:bg-[#c00946] text-white rounded-xl text-base font-bold shadow-lg shadow-[#E30A5C]/25 transition-all hover:-translate-y-1 disabled:opacity-70 disabled:cursor-not-allowed"
//             >
//               {isSubmitting ? (
//                 <>
//                   <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please Wait...
//                 </>
//               ) : (
//                 "Submit Application"
//               )}
//             </Button>

//           </motion.form>
//         </div>
//       </section>

//       <Footer />

//     </main>
//   );
// }





"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  Briefcase, CheckCircle2, Zap, Coffee, 
  Monitor, ArrowRight, UploadCloud, Clock, Loader2 ,GraduationCap
} from "lucide-react";
import { Button } from "@/components/ui/button"; 
import { useTheme } from "next-themes";
import HeroNavbar from "@/components/HeroNavbar";
import Footer from "@/components/Footer";
import HighlightText from "@/components/HighlightText";
import { usePageH1 } from "@/seo/usePageH1";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const FEATURES = [
  { title: "Great Culture", desc: "Collaborative and friendly environment.", icon: <Monitor className="text-blue-500"/> },
  { title: "Flexible Hours", desc: "Focus on output, not hours.", icon: <Coffee className="text-orange-500"/> },
  { title: "High Growth", desc: "Work on enterprise-level projects.", icon: <Zap className="text-[#E30A5C]"/> },
  { 
    title: "Mentorship & Learning", 
    desc: "Direct access to seniors & premium courses.", 
    icon: <GraduationCap className="text-green-500"/> 
  },
];

const JOB_ROLES = [
  "Web Developer",
  "Full Stack Developer",
  "Wordpress / Shopify Developer",
  "SEO",
  "UI/UX Designer",
  "Graphic Designer"
];

const EMPLOYMENT_TYPES = [
  "Internship",
  "Full Time"
];

export default function CareerPage() {
  const h1 = usePageH1();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "", 
    type: "", 
    portfolio: "",
    message: ""
  });

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Backend ke /api/career endpoint pe request bhej rahe hain
      const response = await fetch('https://webkik-backend-website.vercel.app/api/career', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        alert("Application Submitted Successfully! We will contact you soon.");
        setFormData({
          name: "",
          email: "",
          role: "",
          type: "",
          portfolio: "",
          message: ""
        });
      } else {
        alert(data.message || "Something went wrong. Please try again later.");
      }
    } catch (error) {
      console.error("Submission Error:", error);
      alert("Server connection failed. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen relative overflow-x-hidden font-sans bg-white dark:bg-neutral-950 selection:bg-[#E30A5C] selection:text-white">
      
      {/* Background Grid */}
      <div
        className={`fixed inset-0 opacity-[0.04] ${
          isDark ? "opacity-[0.08]" : "opacity-[0.04]"
        } pointer-events-none z-[0]`}
        style={{
          backgroundImage: `linear-gradient(${
            isDark ? "#fff" : "#000"
          } 1px, transparent 1px), linear-gradient(90deg, ${
            isDark ? "#fff" : "#000"
          } 1px, transparent 1px)`,
          backgroundSize: "10px 10px",
          transition: "background-position 0.1s ease-out",
        }}
      />

      <div className="absolute inset-0 grid grid-cols-12 grid-rows-6 pointer-events-none z-[0]">
        <div className="col-start-3 row-span-full w-[1px] h-full bg-neutral-800 dark:bg-neutral-200 opacity-[0.1] hidden md:block"></div>
        <div className="col-start-11 row-span-full w-[1px] h-full bg-neutral-800 dark:bg-neutral-200 opacity-[0.1] hidden md:block"></div>
      </div>

      <HeroNavbar />

      {/* ---------------- SECTION 1: WHY WEBKIK (Hero) ---------------- */}
      <section className="relative pt-32 pb-16 px-4 md:px-8 max-w-7xl mx-auto z-10">
        <motion.div 
          initial="hidden" animate="visible" variants={fadeInUp}
          className="text-center mb-16"
        >
          <span className="px-3 py-1 rounded-full bg-pink-50 dark:bg-pink-900/30 border border-pink-200 dark:border-pink-800 text-[#E30A5C] text-[10px] font-bold tracking-widest uppercase mb-6 inline-flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E30A5C] animate-pulse"/> Join The Revolution
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-neutral-900 dark:text-white mb-4">
            <HighlightText text={h1?.text ?? "Careers at Webkik"} highlight="Webkik" className="text-[#E30A5C]" />
          </h1>
          <p className="text-2xl font-bold text-neutral-800 dark:text-neutral-200 mb-4">Why Build With Webkik?</p>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
            We are not just a service company. We are a tech lab. 
            Join us to build high-performance systems, not just websites.
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {FEATURES.map((feat, i) => (
             <motion.div 
               key={i}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               transition={{ delay: i * 0.1 }}
               className="p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-[#E30A5C] transition-colors group"
             >
                <div className="w-10 h-10 bg-white dark:bg-black rounded-lg flex items-center justify-center mb-4 shadow-sm border border-neutral-200 dark:border-neutral-800 group-hover:scale-110 transition-transform">
                  {feat.icon}
                </div>
                <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-1">{feat.title}</h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">{feat.desc}</p>
             </motion.div>
          ))}
        </div>
      </section>

      {/* ---------------- SECTION 2: APPLY FORM ---------------- */}
      <section className="py-20 px-4 md:px-8 border-t border-neutral-100 dark:border-neutral-900 bg-transparent dark:bg-neutral-950 relative z-10">
        <div className="max-w-3xl mx-auto">
          
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-neutral-900 dark:text-white mb-2">Ready to Apply?</h2>
            <p className="text-neutral-500 text-sm">Fill out the form below. We usually reply within 24 hours.</p>
          </div>

          <motion.form 
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
            onSubmit={handleSubmit}
            className="bg-neutral-50 dark:bg-neutral-900 p-6 md:p-8 rounded-3xl border border-neutral-200 dark:border-neutral-800 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#E30A5C]/10 blur-[50px] rounded-full pointer-events-none" />

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Full Name</label>
                <input 
                  required type="text" name="name" placeholder="John Doe" value={formData.name}
                  className="w-full bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#E30A5C] transition-all"
                  onChange={handleChange}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Email Address</label>
                <input 
                  required type="email" name="email" placeholder="john@example.com" value={formData.email}
                  className="w-full bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#E30A5C] transition-all"
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-[#E30A5C] flex items-center gap-2">
                        Select Position <CheckCircle2 className="w-3 h-3"/>
                    </label>
                    <div className="relative">
                        <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400"/>
                        <select 
                        required name="role" value={formData.role}
                        className="w-full bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-3 pl-10 text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-[#E30A5C] transition-all cursor-pointer text-neutral-700 dark:text-neutral-200"
                        onChange={handleChange}
                        >
                        <option value="" disabled>-- Role --</option>
                        {JOB_ROLES.map((role, index) => (
                            <option key={index} value={role}>{role}</option>
                        ))}
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                        <ArrowRight className="w-4 h-4 text-neutral-400 rotate-90"/>
                        </div>
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 flex items-center gap-2">
                        Employment Type
                    </label>
                    <div className="relative">
                        <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400"/>
                        <select 
                        required name="type" value={formData.type}
                        className="w-full bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-3 pl-10 text-sm appearance-none focus:outline-none focus:ring-2 focus:ring-[#E30A5C] transition-all cursor-pointer text-neutral-700 dark:text-neutral-200"
                        onChange={handleChange}
                        >
                        <option value="" disabled>-- Type --</option>
                        {EMPLOYMENT_TYPES.map((type, index) => (
                            <option key={index} value={type}>{type}</option>
                        ))}
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                        <ArrowRight className="w-4 h-4 text-neutral-400 rotate-90"/>
                        </div>
                    </div>
                </div>
            </div>

            <div className="space-y-2 mb-6">
              <label className="text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Portfolio / GitHub / Resume Link</label>
              <div className="relative">
                <UploadCloud className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400"/>
                <input 
                  type="url" name="portfolio" placeholder="https://github.com/yourusername" value={formData.portfolio}
                  className="w-full bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-3 pl-10 text-sm focus:outline-none focus:ring-2 focus:ring-[#E30A5C] transition-all"
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="space-y-2 mb-8">
              <label className="text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Why should we hire you?</label>
              <textarea 
                rows={4} name="message" placeholder="Tell us about your skills and experience..." value={formData.message}
                className="w-full bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#E30A5C] transition-all resize-none"
                onChange={handleChange}
              />
            </div>

            <Button 
              disabled={isSubmitting}
              className="w-full h-12 bg-[#E30A5C] hover:bg-[#c00946] text-white rounded-xl text-base font-bold shadow-lg shadow-[#E30A5C]/25 transition-all hover:-translate-y-1 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please Wait...
                </>
              ) : (
                "Submit Application"
              )}
            </Button>

          </motion.form>
        </div>
      </section>

      <Footer />

    </main>
  );
}