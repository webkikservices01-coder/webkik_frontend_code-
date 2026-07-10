"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BotMessage } from './utils/markdown';
import type { ChatMessage } from './types';
import { speakText } from './hooks/useSpeech';

interface Props {
  msg: ChatMessage & { role: 'user' | 'bot' };
  isStreaming?: boolean;
  onCopy?: (text: string) => void;
  onLike?: () => void;
  onDislike?: () => void;
  onRegenerate?: () => void;
  onEdit?: (text: string) => void;
  reaction?: 'like' | 'dislike' | null;
  isLast?: boolean;
}

const MessageBubble = ({ msg, isStreaming, onCopy, onLike, onDislike, onRegenerate, onEdit, reaction, isLast }: Props) => {
  const [copied, setCopied]   = useState(false);
  const [editing, setEditing] = useState(false);
  const [editVal, setEditVal] = useState(msg.content);
  const [speaking, setSpeaking] = useState(false);

  const isBot  = msg.role === 'bot';
  const isUser = msg.role === 'user';

  const handleCopy = () => {
    navigator.clipboard.writeText(msg.content).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
    onCopy?.(msg.content);
  };

  const handleSpeak = () => {
    if (speaking) { window.speechSynthesis?.cancel(); setSpeaking(false); return; }
    setSpeaking(true);
    speakText(msg.content);
    const utt = window.speechSynthesis?.speaking;
    const check = setInterval(() => {
      if (!window.speechSynthesis?.speaking) { setSpeaking(false); clearInterval(check); }
    }, 300);
  };

  const commitEdit = () => {
    if (editVal.trim() && editVal !== msg.content) onEdit?.(editVal.trim());
    setEditing(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18 }}
      className={`flex items-end gap-2 group ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      {isBot && (
        <div className="w-6 h-6 rounded-full bg-[#1c1c1c] border border-white/10 overflow-hidden flex items-center justify-center flex-shrink-0 mb-0.5">
          <img src="/logo.png" alt="" className="w-full h-full object-contain p-0.5" />
        </div>
      )}

      <div className="max-w-[82%] space-y-1">
        {editing ? (
          <div className="flex flex-col gap-1">
            <textarea
              autoFocus
              value={editVal}
              onChange={e => setEditVal(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); commitEdit(); } if (e.key === 'Escape') setEditing(false); }}
              rows={3}
              className="bg-[#1a1a1a] border border-[#3a3a3a] text-white text-sm px-3 py-2 rounded-xl resize-none focus:outline-none focus:border-gray-500 w-full"
            />
            <div className="flex gap-1.5 justify-end">
              <button onClick={() => setEditing(false)}
                className="text-[11px] text-gray-500 hover:text-white px-2 py-1 rounded-lg hover:bg-white/5 transition-colors">Cancel</button>
              <button onClick={commitEdit}
                className="text-[11px] text-black bg-white px-3 py-1 rounded-lg hover:bg-gray-100 transition-colors font-medium">Send</button>
            </div>
          </div>
        ) : (
          <div className={`px-3.5 py-2.5 rounded-2xl text-sm ${
            isUser
              ? 'bg-white text-black rounded-br-sm font-light'
              : 'bg-[#161616] border border-[#272727] text-gray-200 rounded-bl-sm font-light'
          }`}>
            {isBot
              ? <BotMessage text={msg.content} streaming={isStreaming} />
              : <span className="whitespace-pre-wrap">{msg.content}</span>
            }
          </div>
        )}

        {/* Action bar */}
        {!editing && !isStreaming && (
          <div className={`flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity ${isUser ? 'justify-end' : 'justify-start pl-1'}`}>
            <button onClick={handleCopy} title="Copy"
              className="p-1 rounded-lg text-gray-600 hover:text-white hover:bg-white/5 transition-all">
              {copied
                ? <svg className="w-3 h-3 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg>
                : <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
              }
            </button>

            {isBot && (
              <>
                <button onClick={handleSpeak} title={speaking ? 'Stop' : 'Read aloud'}
                  className={`p-1 rounded-lg transition-all ${speaking ? 'text-blue-400' : 'text-gray-600 hover:text-white hover:bg-white/5'}`}>
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072M12 6v12m-3.536-9.536a5 5 0 000 7.072M9 12H3" />
                  </svg>
                </button>
                <button onClick={onLike} title="Good response"
                  className={`p-1 rounded-lg transition-all ${reaction === 'like' ? 'text-green-400' : 'text-gray-600 hover:text-white hover:bg-white/5'}`}>
                  <svg className="w-3 h-3" fill={reaction === 'like' ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"/>
                  </svg>
                </button>
                <button onClick={onDislike} title="Bad response"
                  className={`p-1 rounded-lg transition-all ${reaction === 'dislike' ? 'text-red-400' : 'text-gray-600 hover:text-white hover:bg-white/5'}`}>
                  <svg className="w-3 h-3" fill={reaction === 'dislike' ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14H5.236a2 2 0 01-1.789-2.894l3.5-7A2 2 0 018.736 3h4.018c.163 0 .326.02.485.06L17 4m-7 10v2a2 2 0 002 2h.095c.5 0 .905-.405.905-.905 0-.714.211-1.412.608-2.006L17 13V4m-7 10h2m5-10h2a2 2 0 012 2v6a2 2 0 01-2 2h-2.5"/>
                  </svg>
                </button>
                {isLast && (
                  <button onClick={onRegenerate} title="Regenerate"
                    className="p-1 rounded-lg text-gray-600 hover:text-white hover:bg-white/5 transition-all">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                    </svg>
                  </button>
                )}
              </>
            )}

            {isUser && (
              <button onClick={() => setEditing(true)} title="Edit"
                className="p-1 rounded-lg text-gray-600 hover:text-white hover:bg-white/5 transition-all">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                </svg>
              </button>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default MessageBubble;
