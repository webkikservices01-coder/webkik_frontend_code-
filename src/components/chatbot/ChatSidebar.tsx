"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { ChatSession, ChatMessage } from './types';

interface Props {
  sessions: ChatSession[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onNew: () => void;
  onDelete: (id: string) => void;
  onRename: (id: string, title: string) => void;
  onPin: (id: string) => void;
  onClose: () => void;
}

const timeAgo = (ts: number) => {
  const diff = Date.now() - ts;
  const m = Math.floor(diff / 60000);
  const h = Math.floor(m / 60);
  const d = Math.floor(h / 24);
  if (d > 0) return `${d}d ago`;
  if (h > 0) return `${h}h ago`;
  if (m > 0) return `${m}m ago`;
  return 'Just now';
};

const exportTxt = (s: ChatSession) => {
  const lines = (s.messages as ChatMessage[])
    .filter(m => m.role === 'user' || m.role === 'bot')
    .map(m => `${m.role === 'user' ? 'You' : 'Webkik AI'}: ${(m as { content: string }).content}`)
    .join('\n\n');
  const blob = new Blob([`Chat: ${s.title}\nDate: ${new Date(s.createdAt).toLocaleDateString()}\n\n${lines}`], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${s.title.replace(/[^a-z0-9]/gi, '-')}.txt`;
  a.click();
  URL.revokeObjectURL(url);
};

const ChatSidebar = ({ sessions, activeId, onSelect, onNew, onDelete, onRename, onPin, onClose }: Props) => {
  const [search, setSearch]       = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [menuId, setMenuId]       = useState<string | null>(null);

  const filtered = sessions
    .filter(s => s.title.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (a.pinned && !b.pinned) return -1;
      if (!a.pinned && b.pinned) return 1;
      return b.updatedAt - a.updatedAt;
    });

  const startEdit = (s: ChatSession) => {
    setEditingId(s.id);
    setEditTitle(s.title);
    setMenuId(null);
  };

  const commitEdit = (id: string) => {
    if (editTitle.trim()) onRename(id, editTitle.trim());
    setEditingId(null);
  };

  return (
    <motion.div
      initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }}
      transition={{ type: 'spring', damping: 30, stiffness: 320 }}
      className="absolute inset-0 z-10 bg-[#080808] border-r border-[#1e1e1e] flex flex-col"
      onClick={e => { e.stopPropagation(); setMenuId(null); }}
    >
      {/* Header */}
      <div className="px-3 pt-3 pb-2 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full overflow-hidden border border-white/10">
            <img src="/logo.png" alt="Webkik" className="w-full h-full object-contain p-0.5" />
          </div>
          <span className="text-white text-[13px] font-semibold">Chats</span>
          {sessions.length > 0 && (
            <span className="text-[10px] text-gray-600 bg-white/5 px-1.5 py-0.5 rounded-full">{sessions.length}</span>
          )}
        </div>
        <button onClick={onClose} className="text-gray-600 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/5">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* New chat */}
      <div className="px-3 pb-2 flex-shrink-0">
        <button onClick={onNew}
          className="w-full flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-[#2a2a2a] hover:border-[#3a3a3a] rounded-xl px-3 py-2 text-[12px] text-gray-300 hover:text-white transition-all">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New Chat
        </button>
      </div>

      {/* Search */}
      <div className="px-3 pb-2 flex-shrink-0">
        <div className="relative">
          <svg className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search chats…"
            className="w-full bg-[#111] border border-[#222] rounded-xl pl-7 pr-3 py-1.5 text-[11px] text-gray-300 placeholder:text-gray-600 focus:outline-none focus:border-gray-600 transition-colors" />
        </div>
      </div>

      {/* Session list */}
      <div className="flex-1 overflow-y-auto px-2 space-y-0.5 chat-scroll">
        <AnimatePresence>
          {filtered.length === 0 && (
            <p className="text-center text-gray-600 text-[11px] pt-8">No chats yet</p>
          )}
          {filtered.map(s => (
            <motion.div key={s.id}
              initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }}
              className={`group relative rounded-xl px-3 py-2 cursor-pointer transition-colors ${
                s.id === activeId ? 'bg-white/8 border border-[#2a2a2a]' : 'hover:bg-white/5'
              }`}
              onClick={() => { onSelect(s.id); onClose(); }}
            >
              {editingId === s.id ? (
                <input
                  autoFocus
                  value={editTitle}
                  onChange={e => setEditTitle(e.target.value)}
                  onBlur={() => commitEdit(s.id)}
                  onKeyDown={e => { if (e.key === 'Enter') commitEdit(s.id); if (e.key === 'Escape') setEditingId(null); }}
                  onClick={e => e.stopPropagation()}
                  className="w-full bg-transparent text-white text-[12px] outline-none border-b border-gray-600"
                />
              ) : (
                <>
                  <div className="flex items-start gap-1.5 pr-6">
                    {s.pinned && (
                      <svg className="w-2.5 h-2.5 text-amber-500 flex-shrink-0 mt-[2px]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M16 12V4h1V2H7v2h1v8l-2 2v2h5.2v6h1.6v-6H18v-2l-2-2z"/>
                      </svg>
                    )}
                    <p className="text-[12px] text-gray-200 truncate leading-snug">{s.title}</p>
                  </div>
                  <p className="text-[10px] text-gray-600 mt-0.5 pl-0">{timeAgo(s.updatedAt)}</p>

                  {/* 3-dot menu button */}
                  <button
                    onClick={e => { e.stopPropagation(); setMenuId(menuId === s.id ? null : s.id); }}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-600 hover:text-white transition-colors opacity-0 group-hover:opacity-100 p-1 rounded-lg hover:bg-white/10">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                      <circle cx="12" cy="5" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="19" r="1.5"/>
                    </svg>
                  </button>

                  {/* Context menu */}
                  <AnimatePresence>
                    {menuId === s.id && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.92 }}
                        className="absolute right-2 top-8 z-20 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl shadow-xl py-1 w-36"
                        onClick={e => e.stopPropagation()}
                      >
                        <button onClick={() => startEdit(s)}
                          className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] text-gray-300 hover:text-white hover:bg-white/5 transition-colors">
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                          Rename
                        </button>
                        <button onClick={() => { onPin(s.id); setMenuId(null); }}
                          className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] text-gray-300 hover:text-white hover:bg-white/5 transition-colors">
                          <svg className="w-3 h-3" fill={s.pinned ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                          </svg>
                          {s.pinned ? 'Unpin' : 'Pin'}
                        </button>
                        <button onClick={() => { exportTxt(s); setMenuId(null); }}
                          className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] text-gray-300 hover:text-white hover:bg-white/5 transition-colors">
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          Export TXT
                        </button>
                        <div className="my-1 border-t border-[#252525]" />
                        <button onClick={() => { onDelete(s.id); setMenuId(null); }}
                          className="w-full flex items-center gap-2 px-3 py-1.5 text-[11px] text-red-400 hover:text-red-300 hover:bg-red-500/5 transition-colors">
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                          Delete
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <style>{`.chat-scroll{scrollbar-width:thin;scrollbar-color:#2a2a2a transparent}.chat-scroll::-webkit-scrollbar{width:3px}.chat-scroll::-webkit-scrollbar-thumb{background:#2a2a2a;border-radius:3px}`}</style>
    </motion.div>
  );
};

export default ChatSidebar;
