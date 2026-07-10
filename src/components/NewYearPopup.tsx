// "use client";
// import { useState, useEffect } from "react";

// export default function NewYearPopup() {
//   const [showPopup, setShowPopup] = useState(true);
//   const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

//   useEffect(() => {
//     // 3 Seconds auto-close timer (optional: aap isse hata sakte hain agar timer dikhana hai)
//     // const closeTimer = setTimeout(() => setShowPopup(false), 3000);

//     const targetDate = new Date("January 31, 2026 23:59:59").getTime();

//     const interval = setInterval(() => {
//       const now = new Date().getTime();
//       const distance = targetDate - now;

//       if (distance < 0) {
//         clearInterval(interval);
//         setShowPopup(false); // Offer khatam hone pe popup hide ho jaye
//       } else {
//         setTimeLeft({
//           days: Math.floor(distance / (1000 * 60 * 60 * 24)),
//           hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
//           minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
//           seconds: Math.floor((distance % (1000 * 60)) / 1000),
//         });
//       }
//     }, 1000);

//     return () => {
//       clearInterval(interval);
//       // clearTimeout(closeTimer);
//     };
//   }, []);

//   if (!showPopup) return null;

//   return (
//     <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 backdrop-blur-md px-4">
//       <div className="bg-[#e9145b] text-white w-full max-w-xl p-8 rounded-lg text-center relative shadow-2xl animate-in fade-in zoom-in duration-500">
        
//         <h2 className="text-3xl md:text-4xl font-bold mb-2">Happy New Year 2026!</h2>
//         <p className="text-lg opacity-90 mb-6 font-light">Start the year with a stronger digital presence.</p>

//         <div className="flex flex-wrap justify-center gap-2 mb-8">
//           {['Design', 'Development', 'Marketing'].map((tag) => (
//             <span key={tag} className="border border-white/40 px-5 py-1.5 rounded-full text-sm font-medium">{tag}</span>
//           ))}
//         </div>

//         <p className="uppercase tracking-[0.2em] text-[12px] mb-4 font-semibold opacity-80">Limited-time New Year offer</p>

//         {/* --- Updated Countdown Box with Days --- */}
//         <div className="bg-[#121212] rounded-2xl p-6 flex justify-center gap-3 md:gap-6 mb-8">
//           {[
//             { label: 'Days', value: timeLeft.days },
//             { label: 'Hours', value: timeLeft.hours },
//             { label: 'Mins', value: timeLeft.minutes },
//             { label: 'Secs', value: timeLeft.seconds }
//           ].map((item, idx) => (
//             <div key={idx} className="flex flex-col items-center">
//               <div className="bg-white text-black text-xl md:text-2xl font-bold w-12 h-12 md:w-16 md:h-16 flex items-center justify-center rounded-xl mb-2">
//                 {String(item.value).padStart(2, '0')}
//               </div>
//               <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400">{item.label}</span>
//             </div>
//           ))}
//         </div>

//         <button className="bg-white text-black font-extrabold py-4 px-12 rounded-xl hover:scale-105 transition-transform duration-200 shadow-lg text-lg w-full md:w-auto">
//           Get Free Audit
//         </button>

//         <button onClick={() => setShowPopup(false)} className="absolute top-4 right-4 text-white/50 hover:text-white p-2">
//           <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
//         </button>
//       </div>
//     </div>
//   );
// }


"use client";
import { useState, useEffect } from "react";

export default function NewYearPopup() {
  const [showPopup, setShowPopup] = useState(true);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    // --- POPUP AUTO-CLOSE TIMER (10 SECONDS) ---
    const autoClose = setTimeout(() => {
      setShowPopup(false);
    }, 10000); // 10000ms = 10 seconds

    // Countdown Logic (Target: 31 Jan 2026)
    const targetDate = new Date("January 31, 2026 23:59:59").getTime();
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        clearInterval(interval);
        setShowPopup(false);
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => {
      clearInterval(interval);
      clearTimeout(autoClose);
    };
  }, []);

  if (!showPopup) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-lg px-4">
      <div className="relative w-full max-w-2xl animate-in zoom-in duration-500">
        
        {/* Celebration Decorations */}
        <div className="absolute -top-10 -left-6 md:-left-16 text-5xl md:text-7xl opacity-90 rotate-[-15deg]">🎉</div>
        <div className="absolute -top-10 -right-6 md:-right-16 text-5xl md:text-7xl opacity-90 rotate-[15deg]">🎊</div>
        <div className="absolute -bottom-6 -left-6 md:-left-16 text-4xl md:text-6xl animate-bounce">🥳</div>
        <div className="absolute -bottom-6 -right-6 md:-right-16 text-4xl md:text-6xl animate-bounce">🎁</div>

        {/* Main Card */}
        <div className="bg-[#e9145b] text-white p-8 md:p-12 rounded-[40px] text-center shadow-[0_20px_50px_rgba(233,20,91,0.3)] border-4 border-white/10 relative overflow-hidden">
          
          <h2 className="text-4xl md:text-5xl font-extrabold mb-3 tracking-tight">
            Happy New Year 2026!
          </h2>
          <p className="text-lg md:text-xl opacity-95 mb-8 font-medium">
            Start the year with a stronger digital presence.
          </p>

          {/* Category Tags */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {['Design', 'Development', 'Marketing'].map((tag) => (
              <span key={tag} className="border-2 border-white/60 px-6 py-2 rounded-xl text-sm font-bold uppercase tracking-wider">
                {tag}
              </span>
            ))}
          </div>

          <p className="text-sm font-semibold uppercase tracking-[0.3em] mb-6 opacity-90">
            Limited-time New Year offer
          </p>

          {/* Timer Card (White Background like Image) */}
          <div className="bg-white rounded-3xl p-6 md:p-8 flex justify-between gap-2 shadow-inner mb-10">
            {[
              { label: 'Days', value: timeLeft.days },
              { label: 'Hours', value: timeLeft.hours },
              { label: 'Mins', value: timeLeft.minutes },
              { label: 'Seconds', value: timeLeft.seconds }
            ].map((item, idx) => (
              <div key={idx} className="flex-1">
                <div className="bg-[#262626] text-white text-2xl md:text-4xl font-black py-4 rounded-2xl mb-2 flex items-center justify-center">
                  {String(item.value).padStart(2, '0')}
                </div>
                <span className="text-[10px] md:text-xs uppercase font-black tracking-widest text-gray-500">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <button className="bg-white text-black text-xl font-black py-5 px-16 rounded-2xl hover:bg-gray-100 transform hover:scale-105 transition-all shadow-xl w-full md:w-auto uppercase tracking-wide">
            Get Free Audit
          </button>

          {/* Close Icon */}
          <button 
            onClick={() => setShowPopup(false)}
            className="absolute top-6 right-6 text-white/40 hover:text-white transition-all scale-125"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>
      </div>
    </div>
  );
}