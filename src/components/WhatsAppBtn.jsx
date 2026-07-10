"use client";

import React, { useState } from "react";
import { Send, X, MoreVertical } from "lucide-react";

const WhatsAppWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");

  const phoneNumber = "919868698698";

  const getCurrentTime = () => {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const handleSend = () => {
    if (!message.trim()) return;
    const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappLink, "_blank");
    setMessage("");
  };

  return (
    <div className="fixed bottom-4 left-4 md:bottom-8 md:left-8 z-[9999] font-sans flex flex-col items-end gap-4">
      
      {/* --- CHAT WINDOW --- */}
      {isOpen && (
        <div className="w-[85vw] max-w-[330px] h-[400px] md:h-[450px] bg-[#efeae2] rounded-lg shadow-2xl overflow-hidden animate-in slide-in-from-bottom-5 fade-in duration-300 flex flex-col border border-gray-200 relative mb-2 md:mb-0 mr-1 md:mr-0">
          
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-40 pointer-events-none" 
               style={{ 
                 backgroundImage: "url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')",
                 backgroundRepeat: "repeat",
                 backgroundSize: "400px"
               }}>
          </div>

          {/* --- HEADER --- */}
          <div className="bg-[#075E54] p-3 flex items-center justify-between text-white shadow-md z-10 shrink-0">
            <div className="flex items-center gap-2">
              <button onClick={() => setIsOpen(false)} className="mr-1">
                 <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="text-white"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
              </button>
              
              <div className="relative w-8 h-8 md:w-9 md:h-9 bg-white rounded-full overflow-hidden border border-white/20 p-0.5">
                 <img src="/logo.png" alt="Webkik" className="w-full h-full object-contain" />
              </div>
              
              <div className="leading-tight cursor-default overflow-hidden">
                <h4 className="font-semibold text-sm md:text-base truncate">Webkik Services</h4>
                <p className="text-[10px] md:text-[11px] opacity-80">Official Business Account</p>
              </div>
            </div>
            
            <div className="flex items-center">
              <MoreVertical size={20} className="cursor-pointer text-white/80 hover:text-white" />
            </div>
          </div>

          {/* --- CHAT BODY --- */}
          <div className="flex-1 p-3 md:p-4 overflow-y-auto z-10 flex flex-col gap-2 custom-scrollbar">
            <div className="flex justify-center mb-2">
                <span className="bg-[#e1f3fb] text-gray-600 text-[10px] font-medium px-2 py-1 rounded shadow-sm uppercase tracking-wide">
                    Today
                </span>
            </div>

            <div className="flex justify-center mb-4 text-center">
                <p className="bg-[#fdf3c4] text-[10px] text-gray-600 px-3 py-1.5 rounded-lg shadow-sm w-[90%] leading-tight">
                    🔒 Messages and calls are end-to-end encrypted.
                </p>
            </div>

            <div className="self-start bg-white rounded-tr-lg rounded-bl-lg rounded-br-lg shadow-sm max-w-[85%] p-1.5 relative group">
              <span className="absolute -left-2 top-0 text-white">
                <svg viewBox="0 0 8 13" height="13" width="8" fill="currentColor"><path d="M1.533,2.568L8,11.193V0L2.812,0C1.042,0,0.474,1.156,1.533,2.568z"></path></svg>
              </span>
              
              <div className="px-2 pt-1 pb-4 text-[13px] md:text-[14px] text-gray-800 leading-snug">
                Welcome to <b>Webkik Services!</b> 🚀 <br/> 
                How can we assist you with Design or Development today?
              </div>
              <span className="absolute bottom-1 right-2 text-[10px] text-gray-400">
                {getCurrentTime()}
              </span>
            </div>
          </div>

          {/* --- INPUT AREA --- */}
          <div className="p-2 bg-[#f0f2f5] flex items-center gap-2 z-10 shrink-0">
            <div className="flex-1 bg-white rounded-full px-4 py-2 flex items-center shadow-sm">
                <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type a message"
                className="flex-1 bg-transparent text-sm focus:outline-none text-gray-700 placeholder:text-gray-400"
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                />
            </div>

            <button 
              onClick={handleSend}
              disabled={!message.trim()}
              className={`p-2.5 rounded-full shadow-md transition-all flex items-center justify-center transform active:scale-95
                ${message.trim() 
                  ? "bg-[#075E54] text-white hover:bg-[#064c43] cursor-pointer" 
                  : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
            >
              <Send size={18} className="ml-0.5" />
            </button>
          </div>
        </div>
      )}

      {/* --- FLOATING BUTTON --- */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-center w-12 h-12 md:w-14 md:h-14 bg-[#25D366] rounded-full shadow-[0_4px_14px_rgba(0,0,0,0.25)] hover:scale-110 transition-all duration-300 group relative z-[9999]"
      >
        {!isOpen && (
           <span className="absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75 animate-ping"></span>
        )}

        {isOpen ? (
          <X size={24} className="text-white" />
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" className="text-white md:w-8 md:h-8" viewBox="0 0 16 16">
            <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/>
          </svg>
        )}
      </button>
    </div>
  );
};

export default WhatsAppWidget;