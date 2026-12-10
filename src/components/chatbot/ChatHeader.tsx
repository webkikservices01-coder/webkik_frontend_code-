"use client";
import React from 'react';
import { Phone, Video } from 'lucide-react';
import type { CallAvailability, CallMode } from './services/aiCall';

interface Props {
  onOpenSidebar: () => void;
  onNewChat: () => void;
  onClose: () => void;
  onClearChat: () => void;
  calls: CallAvailability;
  onCall: (mode: CallMode) => void;
}

const ChatHeader = ({ onOpenSidebar, onNewChat, onClose, onClearChat, calls, onCall }: Props) => (
  <div className="bg-[#0f0f0f] border-b border-[#232323] px-3 py-2.5 flex items-center justify-between flex-shrink-0">
    <div className="flex items-center gap-2">
      <button onClick={onOpenSidebar}
        className="text-gray-600 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-white/5 flex-shrink-0"
        title="Chat history">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
      <div className="relative flex-shrink-0">
        <div className="w-7 h-7 rounded-full bg-[#1c1c1c] flex items-center justify-center overflow-hidden border border-white/10">
          <img src="/logo.png" alt="Webkik" className="w-full h-full object-contain p-0.5" />
        </div>
        <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-green-500 border-2 border-[#0f0f0f]" />
      </div>
      <div>
        <p className="text-white text-[13px] font-semibold leading-none tracking-[-0.2px]">Webkik AI</p>
        <p className="text-gray-500 text-[10px] mt-0.5 flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block" />
          Online · Webkik Bot
        </p>
      </div>
    </div>
    <div className="flex items-center gap-1">
      {calls.voice && (
        <button onClick={() => onCall('voice')}
          className="text-emerald-400 hover:text-emerald-300 transition-colors p-1.5 rounded-lg hover:bg-emerald-500/10"
          title="AI voice call" aria-label="AI voice call">
          <Phone className="w-3.5 h-3.5" />
        </button>
      )}
      {calls.video && (
        <button onClick={() => onCall('video')}
          className="text-emerald-400 hover:text-emerald-300 transition-colors p-1.5 rounded-lg hover:bg-emerald-500/10"
          title="AI video call" aria-label="AI video call">
          <Video className="w-4 h-4" />
        </button>
      )}
      <button onClick={onNewChat}
        className="text-gray-600 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-white/5"
        title="New chat">
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      </button>
      <button onClick={onClearChat}
        className="text-gray-600 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-white/5"
        title="Clear chat">
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
      <button onClick={onClose}
        className="text-gray-600 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-white/5"
        title="Close">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  </div>
);

export default ChatHeader;
