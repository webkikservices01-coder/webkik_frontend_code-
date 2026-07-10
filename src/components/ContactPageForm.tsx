// "use client";

// import { useEffect, useRef, useState } from "react";
// import { useSearchParams } from "@/shims/next-navigation";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent } from "@/components/ui/card";
// import emailjs from "@emailjs/browser";
// import { InlineWidget } from "react-calendly";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   Send, Calendar, CheckCircle2, AlertCircle,
//   Phone, User, Building2, MessageSquare, Mail, X, Bot,
// } from "lucide-react";

// interface FormValues {
//   name: string;
//   email: string;
//   phone: string;
//   company: string;
//   message: string;
// }

// const EMPTY: FormValues = { name: '', email: '', phone: '', company: '', message: '' };

// // Fields that glow green when filled by the bot
// type FilledSet = Set<keyof FormValues>;

// export default function ContactPageForm() {
//   const searchParams  = useSearchParams();
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [status, setStatus]             = useState<"idle" | "success" | "error">("idle");
//   const [error, setError]               = useState<string | null>(null);
//   const [view, setView]                 = useState<"form" | "calendar">("form");
//   const [values, setValues]             = useState<FormValues>(EMPTY);
//   const [filledByBot, setFilledByBot]   = useState(false);
//   const [highlighted, setHighlighted]   = useState<FilledSet>(new Set());
//   const highlightTimer                  = useRef<ReturnType<typeof setTimeout> | null>(null);

//   // Read tab from URL
//   useEffect(() => {
//     const mode = searchParams.get("mode");
//     if (mode === "book")    setView("calendar");
//     else if (mode === "message") setView("form");
//   }, [searchParams]);

//   // Apply prefill data (called from both sources)
//   const applyPrefill = (data: Partial<FormValues>) => {
//     const filled = new Set<keyof FormValues>();
//     setValues(prev => {
//       const next = { ...prev };
//       (Object.keys(data) as (keyof FormValues)[]).forEach(k => {
//         if (data[k]) { next[k] = data[k]!; filled.add(k); }
//       });
//       return next;
//     });
//     if (filled.size > 0) {
//       setFilledByBot(true);
//       setView('form');
//       setHighlighted(filled);
//       if (highlightTimer.current) clearTimeout(highlightTimer.current);
//       highlightTimer.current = setTimeout(() => setHighlighted(new Set()), 2500);
//     }
//   };

//   // Source 1: real-time custom event (chatbot on same page)
//   useEffect(() => {
//     const handler = (e: Event) => {
//       applyPrefill((e as CustomEvent<Partial<FormValues>>).detail ?? {});
//     };
//     window.addEventListener('chatbot-prefill', handler);
//     return () => window.removeEventListener('chatbot-prefill', handler);
//   // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   // Source 2: sessionStorage (chatbot navigated from another page)
//   useEffect(() => {
//     try {
//       const raw = sessionStorage.getItem('chatbot_prefill');
//       if (raw) {
//         applyPrefill(JSON.parse(raw));
//         sessionStorage.removeItem('chatbot_prefill');
//       }
//     } catch (_) {}
//   // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   const set = (field: keyof FormValues) =>
//     (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
//       setValues(v => ({ ...v, [field]: e.target.value }));

//   const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
//     event.preventDefault();
//     setIsSubmitting(true);
//     setStatus("idle");
//     setError(null);

//     const serviceId  = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
//     const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
//     const publicKey  = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

//     if (!serviceId || !templateId || !publicKey) {
//       setError("Email service is not configured.");
//       setStatus("error");
//       setIsSubmitting(false);
//       return;
//     }

//     try {
//       await emailjs.send(
//         serviceId, templateId,
//         {
//           from_name: values.name,
//           reply_to:  values.email,
//           phone:     values.phone,
//           company:   values.company,
//           message:   values.message,
//           to_email:  process.env.NEXT_PUBLIC_EMAILJS_TO_EMAIL ?? "",
//         },
//         { publicKey }
//       );
//       setStatus("success");
//       setValues(EMPTY);
//       setFilledByBot(false);
//     } catch (_) {
//       setError("Something went wrong. Please try again.");
//       setStatus("error");
//     } finally {
//       setIsSubmitting(false);
//       setTimeout(() => setStatus("idle"), 5000);
//     }
//   };

//   // Helper: highlighted border class
//   const hl = (field: keyof FormValues) =>
//     highlighted.has(field)
//       ? 'border-emerald-500 dark:border-emerald-500 ring-1 ring-emerald-500/25'
//       : '';

//   return (
//     <div className="w-full max-w-3xl mx-auto px-0 md:px-4 py-6 md:space-y-8 space-y-6">

//       {/* Tab switcher */}
//       <div className="flex p-1 bg-secondary/80 rounded-xl max-w-[320px] md:max-w-md mx-auto border border-border/50 shadow-inner backdrop-blur-md">
//         <button
//           onClick={() => setView("form")}
//           className={`flex-1 flex items-center justify-center gap-2 py-2 md:py-2.5 rounded-lg text-xs md:text-sm font-bold transition-all duration-300 ${
//             view === "form"
//               ? "bg-primary text-primary-foreground shadow-lg scale-100"
//               : "text-muted-foreground hover:text-foreground hover:bg-background/40 scale-95"
//           }`}
//         >
//           <Send size={14} /> Message
//         </button>
//         <button
//           onClick={() => setView("calendar")}
//           className={`flex-1 flex items-center justify-center gap-2 py-2 md:py-2.5 rounded-lg text-xs md:text-sm font-bold transition-all duration-300 ${
//             view === "calendar"
//               ? "bg-primary text-primary-foreground shadow-lg scale-100"
//               : "text-muted-foreground hover:text-foreground hover:bg-background/40 scale-95"
//           }`}
//         >
//           <Calendar size={14} /> Book Call
//         </button>
//       </div>

//       <AnimatePresence mode="wait">
//         {view === "form" ? (
//           <motion.div key="form-view"
//             initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
//             transition={{ duration: 0.3 }}>

//             {/* ── AI-filled banner ── */}
//             <AnimatePresence>
//               {filledByBot && (
//                 <motion.div
//                   key="bot-banner"
//                   initial={{ opacity: 0, y: -6 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   exit={{ opacity: 0, y: -6 }}
//                   transition={{ duration: 0.25 }}
//                   className="flex items-center gap-2 mb-3 px-3 py-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 text-[12px] text-emerald-700 dark:text-emerald-400"
//                 >
//                   <Bot size={13} className="text-emerald-500 flex-shrink-0" />
//                   <span>Form pre-filled by <strong>Webkik AI Assistant</strong> — review and send when ready.</span>
//                   <button
//                     type="button"
//                     onClick={() => setFilledByBot(false)}
//                     className="ml-auto text-emerald-400 hover:text-emerald-600 dark:hover:text-emerald-300 transition-colors flex-shrink-0"
//                   >
//                     <X size={13} />
//                   </button>
//                 </motion.div>
//               )}
//             </AnimatePresence>

//             <Card className="border-border/50 shadow-lg bg-card/50 backdrop-blur-sm overflow-hidden">
//               <CardContent className="p-5 md:p-8">
//                 <form onSubmit={handleSubmit} className="grid gap-4 md:gap-6">
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                     <div className="space-y-2">
//                       <label className="text-sm font-medium flex items-center gap-2">
//                         <User size={14} className="text-primary" /> Name
//                       </label>
//                       <Input
//                         name="name" placeholder="John Doe" required
//                         value={values.name} onChange={set('name')}
//                         className={`bg-background/50 h-10 md:h-12 transition-all duration-700 ${hl('name')}`}
//                       />
//                     </div>
//                     <div className="space-y-2">
//                       <label className="text-sm font-medium flex items-center gap-2">
//                         <Mail size={14} className="text-primary" /> Email
//                       </label>
//                       <Input
//                         name="email" type="email" placeholder="john@company.com" required
//                         value={values.email} onChange={set('email')}
//                         className={`bg-background/50 h-10 md:h-12 transition-all duration-700 ${hl('email')}`}
//                       />
//                     </div>
//                   </div>

//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                     <div className="space-y-2">
//                       <label className="text-sm font-medium flex items-center gap-2">
//                         <Phone size={14} className="text-primary" /> Phone
//                       </label>
//                       <Input
//                         name="phone" type="tel" placeholder="+91 98*** ***80" required
//                         value={values.phone} onChange={set('phone')}
//                         className={`bg-background/50 h-10 md:h-12 transition-all duration-700 ${hl('phone')}`}
//                       />
//                     </div>
//                     <div className="space-y-2">
//                       <label className="text-sm font-medium flex items-center gap-2">
//                         <Building2 size={14} className="text-primary" /> Company
//                       </label>
//                       <Input
//                         name="company" placeholder="Business Name"
//                         value={values.company} onChange={set('company')}
//                         className={`bg-background/50 h-10 md:h-12 transition-all duration-700 ${hl('company')}`}
//                       />
//                     </div>
//                   </div>

//                   <div className="space-y-2">
//                     <label className="text-sm font-medium flex items-center gap-2">
//                       <MessageSquare size={14} className="text-primary" /> Message
//                     </label>
//                     <Textarea
//                       name="message" placeholder="Tell us about your project..." required
//                       value={values.message} onChange={set('message')}
//                       className={`min-h-[120px] md:min-h-[160px] bg-background/50 transition-all duration-700 ${hl('message')}`}
//                     />
//                   </div>

//                   <Button type="submit" size="lg" className="w-full gap-2 group h-11 md:h-12" disabled={isSubmitting}>
//                     {isSubmitting ? "Sending..." : (
//                       <>Send Message <Send size={16} className="group-hover:translate-x-1 transition-transform" /></>
//                     )}
//                   </Button>

//                   {status === "success" && (
//                     <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
//                       className="flex items-center gap-2 text-green-500 justify-center bg-green-500/10 p-3 rounded-lg border border-green-500/20 text-sm">
//                       <CheckCircle2 size={16} /> Sent successfully!
//                     </motion.div>
//                   )}
//                   {status === "error" && (
//                     <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
//                       className="flex items-center gap-2 text-destructive justify-center bg-destructive/10 p-3 rounded-lg border border-destructive/20 text-sm">
//                       <AlertCircle size={16} /> {error}
//                     </motion.div>
//                   )}
//                 </form>
//               </CardContent>
//             </Card>
//           </motion.div>
//         ) : (
//           <motion.div key="calendar-view"
//             initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
//             transition={{ duration: 0.3 }}
//             className="rounded-2xl border border-border shadow-2xl overflow-hidden bg-white min-h-[500px] md:min-h-[650px]">
//             <InlineWidget
//               url="https://calendly.com/webkikservices"
//               styles={{ height: '650px', width: '100%' }}
//               pageSettings={{ backgroundColor: 'ffffff', primaryColor: '000000', textColor: '4d5055' }}
//             />
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }





"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "@/shims/next-navigation";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { InlineWidget } from "react-calendly";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send, Calendar, CheckCircle2, AlertCircle,
  Phone, User, Building2, MessageSquare, Mail, X, Bot,
} from "lucide-react";

interface FormValues {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
}

const EMPTY: FormValues = { name: '', email: '', phone: '', company: '', message: '' };

// Fields that glow green when filled by the bot
type FilledSet = Set<keyof FormValues>;

export default function ContactPageForm() {
  const searchParams  = useSearchParams();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus]             = useState<"idle" | "success" | "error">("idle");
  const [error, setError]               = useState<string | null>(null);
  const [view, setView]                 = useState<"form" | "calendar">("form");
  const [values, setValues]             = useState<FormValues>(EMPTY);
  const [filledByBot, setFilledByBot]   = useState(false);
  const [highlighted, setHighlighted]   = useState<FilledSet>(new Set());
  const highlightTimer                  = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Read tab from URL
  useEffect(() => {
    const mode = searchParams.get("mode");
    if (mode === "book")    setView("calendar");
    else if (mode === "message") setView("form");
  }, [searchParams]);

  // Apply prefill data (called from both sources)
  const applyPrefill = (data: Partial<FormValues>) => {
    const filled = new Set<keyof FormValues>();
    setValues(prev => {
      const next = { ...prev };
      (Object.keys(data) as (keyof FormValues)[]).forEach(k => {
        if (data[k]) { next[k] = data[k]!; filled.add(k); }
      });
      return next;
    });
    if (filled.size > 0) {
      setFilledByBot(true);
      setView('form');
      setHighlighted(filled);
      if (highlightTimer.current) clearTimeout(highlightTimer.current);
      highlightTimer.current = setTimeout(() => setHighlighted(new Set()), 2500);
    }
  };

  // Source 1: real-time custom event (chatbot on same page)
  useEffect(() => {
    const handler = (e: Event) => {
      applyPrefill((e as CustomEvent<Partial<FormValues>>).detail ?? {});
    };
    window.addEventListener('chatbot-prefill', handler);
    return () => window.removeEventListener('chatbot-prefill', handler);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Source 2: sessionStorage (chatbot navigated from another page)
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem('chatbot_prefill');
      if (raw) {
        applyPrefill(JSON.parse(raw));
        sessionStorage.removeItem('chatbot_prefill');
      }
    } catch (_) {}
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const set = (field: keyof FormValues) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setValues(v => ({ ...v, [field]: e.target.value }));

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus("idle");
    setError(null);

    try {
      // API call to your Node.js backend
      // Production me isko process.env.NEXT_PUBLIC_API_URL jaisi variable se replace kar sakte ho
      const response = await fetch('https://webkik-backend-website.vercel.app/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus("success");
        setValues(EMPTY);
        setFilledByBot(false);
      } else {
        setError(result.message || "Failed to send message.");
        setStatus("error");
      }
    } catch (err) {
      console.error("Submission Error:", err);
      setError("Server connection failed. Make sure backend is running.");
      setStatus("error");
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  // Helper: highlighted border class
  const hl = (field: keyof FormValues) =>
    highlighted.has(field)
      ? 'border-emerald-500 dark:border-emerald-500 ring-1 ring-emerald-500/25'
      : '';

  return (
    <div className="w-full max-w-3xl mx-auto px-0 md:px-4 py-6 md:space-y-8 space-y-6">

      {/* Tab switcher */}
      <div className="flex p-1 bg-secondary/80 rounded-xl max-w-[320px] md:max-w-md mx-auto border border-border/50 shadow-inner backdrop-blur-md">
        <button
          onClick={() => setView("form")}
          className={`flex-1 flex items-center justify-center gap-2 py-2 md:py-2.5 rounded-lg text-xs md:text-sm font-bold transition-all duration-300 ${
            view === "form"
              ? "bg-primary text-primary-foreground shadow-lg scale-100"
              : "text-muted-foreground hover:text-foreground hover:bg-background/40 scale-95"
          }`}
        >
          <Send size={14} /> Message
        </button>
        <button
          onClick={() => setView("calendar")}
          className={`flex-1 flex items-center justify-center gap-2 py-2 md:py-2.5 rounded-lg text-xs md:text-sm font-bold transition-all duration-300 ${
            view === "calendar"
              ? "bg-primary text-primary-foreground shadow-lg scale-100"
              : "text-muted-foreground hover:text-foreground hover:bg-background/40 scale-95"
          }`}
        >
          <Calendar size={14} /> Book Call
        </button>
      </div>

      <AnimatePresence mode="wait">
        {view === "form" ? (
          <motion.div key="form-view"
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}>

            {/* ── AI-filled banner ── */}
            <AnimatePresence>
              {filledByBot && (
                <motion.div
                  key="bot-banner"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="flex items-center gap-2 mb-3 px-3 py-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 text-[12px] text-emerald-700 dark:text-emerald-400"
                >
                  <Bot size={13} className="text-emerald-500 flex-shrink-0" />
                  <span>Form pre-filled by <strong>Webkik AI Assistant</strong> — review and send when ready.</span>
                  <button
                    type="button"
                    onClick={() => setFilledByBot(false)}
                    className="ml-auto text-emerald-400 hover:text-emerald-600 dark:hover:text-emerald-300 transition-colors flex-shrink-0"
                  >
                    <X size={13} />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            <Card className="border-border/50 shadow-lg bg-card/50 backdrop-blur-sm overflow-hidden">
              <CardContent className="p-5 md:p-8">
                <form onSubmit={handleSubmit} className="grid gap-4 md:gap-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium flex items-center gap-2">
                        <User size={14} className="text-primary" /> Name
                      </label>
                      <Input
                        name="name" placeholder="John Doe" required
                        value={values.name} onChange={set('name')}
                        className={`bg-background/50 h-10 md:h-12 transition-all duration-700 ${hl('name')}`}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium flex items-center gap-2">
                        <Mail size={14} className="text-primary" /> Email
                      </label>
                      <Input
                        name="email" type="email" placeholder="john@company.com" required
                        value={values.email} onChange={set('email')}
                        className={`bg-background/50 h-10 md:h-12 transition-all duration-700 ${hl('email')}`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium flex items-center gap-2">
                        <Phone size={14} className="text-primary" /> Phone
                      </label>
                      <Input
                        name="phone" type="tel" placeholder="+91 98*** ***80" required
                        value={values.phone} onChange={set('phone')}
                        className={`bg-background/50 h-10 md:h-12 transition-all duration-700 ${hl('phone')}`}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium flex items-center gap-2">
                        <Building2 size={14} className="text-primary" /> Company
                      </label>
                      <Input
                        name="company" placeholder="Business Name"
                        value={values.company} onChange={set('company')}
                        className={`bg-background/50 h-10 md:h-12 transition-all duration-700 ${hl('company')}`}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium flex items-center gap-2">
                      <MessageSquare size={14} className="text-primary" /> Message
                    </label>
                    <Textarea
                      name="message" placeholder="Tell us about your project..." required
                      value={values.message} onChange={set('message')}
                      className={`min-h-[120px] md:min-h-[160px] bg-background/50 transition-all duration-700 ${hl('message')}`}
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full gap-2 group h-11 md:h-12" disabled={isSubmitting}>
                    {isSubmitting ? "Sending..." : (
                      <>Send Message <Send size={16} className="group-hover:translate-x-1 transition-transform" /></>
                    )}
                  </Button>

                  {status === "success" && (
                    <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                      className="flex items-center gap-2 text-green-500 justify-center bg-green-500/10 p-3 rounded-lg border border-green-500/20 text-sm">
                      <CheckCircle2 size={16} /> Sent successfully!
                    </motion.div>
                  )}
                  {status === "error" && (
                    <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                      className="flex items-center gap-2 text-destructive justify-center bg-destructive/10 p-3 rounded-lg border border-destructive/20 text-sm">
                      <AlertCircle size={16} /> {error}
                    </motion.div>
                  )}
                </form>
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          <motion.div key="calendar-view"
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl border border-border shadow-2xl overflow-hidden bg-white min-h-[500px] md:min-h-[650px]">
            <InlineWidget
              url="https://calendly.com/webkikservices"
              styles={{ height: '650px', width: '100%' }}
              pageSettings={{ backgroundColor: 'ffffff', primaryColor: '000000', textColor: '4d5055' }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}