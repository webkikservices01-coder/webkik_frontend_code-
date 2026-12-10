"use client";

import React, { useState, useRef, useEffect, useCallback, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter, usePathname } from "@/shims/next-navigation";
import { buildSystemPrompt, isKnownProjectSlug } from '@/constants/websiteKnowledge';

import type { ChatMessage, ChatSession, UploadedFile, Reaction } from './types';
import { streamClaude } from './services/anthropic';
import {
  loadSessions, saveSessions, createSession, updateSession,
  deleteSession, getActiveSessionId, setActiveSessionId, generateId,
} from './services/storage';
import { parseResponse, buildApiHistory, getQuickReplies } from './utils/parser';
import { fetchCallStatus, WA_NUM, type CallAvailability, type CallMode } from './services/aiCall';

import ChatHeader    from './ChatHeader';
import ChatSidebar   from './ChatSidebar';
import MessageBubble from './MessageBubble';
import ProjectSlider from './ProjectSlider';
import TypingIndicator from './TypingIndicator';
import ChatInput     from './ChatInput';

// The call screen (and Calendly) loads only when a call is opened.
const AiCallHost = lazy(() => import('./AiCallHost'));

// ── Constants ────────────────────────────────────────────────────────────────
const INITIAL_BOT_MSG: ChatMessage = {
  role: 'bot',
  id: 'init',
  content: "Hi! I'm **Webkik Bot** — your Webkik Services assistant. Ask me about our **services**, **projects**, **pricing**, or how to **get started!**",
};

const CALL_CHIP = '📞 Talk to AI on a call';

const INIT_SUGGESTIONS = [
  'What services do you offer?',
  'Show me your projects',
  'Pricing & packages?',
  'Book a consultation',
];

// ── Main Component ───────────────────────────────────────────────────────────
const ChatbotWidget = () => {
  const [isOpen, setIsOpen]           = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);

  const [sessions, setSessions]   = useState<ChatSession[]>([]);
  const [activeId, setActiveId]   = useState<string | null>(null);
  const [messages, setMessages]   = useState<ChatMessage[]>([INITIAL_BOT_MSG]);

  const [input, setInput]             = useState('');
  const [isLoading, setIsLoading]     = useState(false);
  const [streamingId, setStreamingId] = useState<string | null>(null);
  const [isFirstMsg, setIsFirstMsg]   = useState(true);
  const [quickReplies, setQuickReplies] = useState<string[]>([]);
  const [reactions, setReactions]     = useState<Record<string, 'like' | 'dislike'>>({});
  const [pendingFiles, setPendingFiles] = useState<UploadedFile[]>([]);
  const [showScrollBtn, setShowScrollBtn] = useState(false);
  const [calls, setCalls]             = useState<CallAvailability>({ voice: false, video: false });
  const [callMode, setCallMode]       = useState<CallMode | null>(null);
  const callsChecked                  = useRef(false);

  const endRef           = useRef<HTMLDivElement>(null);
  const inputRef         = useRef<HTMLInputElement>(null);
  const scrollRef        = useRef<HTMLDivElement>(null);
  const firstTokenRef    = useRef(false);
  const router        = useRouter();
  const pathname      = usePathname();

  // ── Session bootstrap ──────────────────────────────────────────────────────
  useEffect(() => {
    const stored = loadSessions();
    setSessions(stored);
    const savedActive = getActiveSessionId();
    if (savedActive && stored.find(s => s.id === savedActive)) {
      const sess = stored.find(s => s.id === savedActive)!;
      setActiveId(savedActive);
      setMessages(sess.messages.length ? sess.messages : [INITIAL_BOT_MSG]);
      setIsFirstMsg(!sess.messages.some(m => m.role === 'user'));
    } else if (stored.length) {
      const latest = [...stored].sort((a, b) => b.updatedAt - a.updatedAt)[0];
      setActiveId(latest.id);
      setMessages(latest.messages.length ? latest.messages : [INITIAL_BOT_MSG]);
      setIsFirstMsg(!latest.messages.some(m => m.role === 'user'));
    }
  }, []);

  // ── Persist sessions on change ─────────────────────────────────────────────
  useEffect(() => { saveSessions(sessions); }, [sessions]);

  // ── Sync messages → active session ────────────────────────────────────────
  useEffect(() => {
    if (!activeId) return;
    setSessions(prev => updateSession(prev, activeId, messages));
  }, [messages, activeId]);

  // ── Auto-scroll ────────────────────────────────────────────────────────────
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // ── AI calls: ask the backend once, when the chat is first opened ──────────
  useEffect(() => {
    if (!isOpen || callsChecked.current) return;
    callsChecked.current = true;
    fetchCallStatus().then(setCalls);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        endRef.current?.scrollIntoView({ behavior: 'instant' });
        inputRef.current?.focus();
      }, 300);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isLoading && !streamingId && isOpen)
      setTimeout(() => inputRef.current?.focus(), 50);
  }, [isLoading, streamingId, isOpen]);

  // ── Helpers ────────────────────────────────────────────────────────────────
  const addMsg = useCallback((msg: ChatMessage) =>
    setMessages(prev => [...prev, { ...msg, id: msg.id ?? generateId() }]), []);

  const newChat = useCallback(() => {
    const sess = createSession();
    setSessions(prev => [sess, ...prev]);
    setActiveId(sess.id);
    setActiveSessionId(sess.id);
    setMessages([INITIAL_BOT_MSG]);
    setIsFirstMsg(true);
    setQuickReplies([]);
    setInput('');
    setShowSidebar(false);
  }, []);

  const selectSession = useCallback((id: string) => {
    const sess = sessions.find(s => s.id === id);
    if (!sess) return;
    setActiveId(id);
    setActiveSessionId(id);
    setMessages(sess.messages.length ? sess.messages : [INITIAL_BOT_MSG]);
    setIsFirstMsg(!sess.messages.some(m => m.role === 'user'));
    setQuickReplies([]);
    setShowSidebar(false);
  }, [sessions]);

  const deleteSessionCb = useCallback((id: string) => {
    setSessions(prev => {
      const next = deleteSession(prev, id);
      saveSessions(next);
      return next;
    });
    if (id === activeId) newChat();
  }, [activeId, newChat]);

  const renameSession = useCallback((id: string, title: string) => {
    setSessions(prev => prev.map(s => s.id === id ? { ...s, title } : s));
  }, []);

  const clearChat = useCallback(() => {
    setMessages([INITIAL_BOT_MSG]);
    setIsFirstMsg(true);
    setQuickReplies([]);
  }, []);

  const pinSession = useCallback((id: string) => {
    setSessions(prev => prev.map(s => s.id === id ? { ...s, pinned: !s.pinned } : s));
  }, []);

  const handleScrollMessages = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const distFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    setShowScrollBtn(distFromBottom > 140);
  }, []);

  const scrollToBottom = useCallback(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  // ── Send message ───────────────────────────────────────────────────────────
  const sendMessage = useCallback(async (text?: string, files?: UploadedFile[]) => {
    const userText = (text ?? input).trim();
    const attachedFiles = files ?? pendingFiles;
    if (!userText && !attachedFiles.length) return;
    if (isLoading || streamingId) return;

    // Ensure active session exists
    let currentId = activeId;
    if (!currentId) {
      const sess = createSession(userText);
      setSessions(prev => [sess, ...prev]);
      setActiveId(sess.id);
      setActiveSessionId(sess.id);
      currentId = sess.id;
    }

    // Auto-title session from first user message
    if (isFirstMsg && userText) {
      setSessions(prev => prev.map(s => s.id === currentId
        ? { ...s, title: userText.slice(0, 40) + (userText.length > 40 ? '…' : '') }
        : s));
    }

    // Build user message (include file context if any)
    let fullUserText = userText;
    if (attachedFiles.length) {
      const fileContext = attachedFiles.map(f => f.content).join('\n\n');
      fullUserText = fileContext + (userText ? '\n\n' + userText : '');
    }

    const userMsg: ChatMessage = { role: 'user', content: userText || 'Attached files', id: generateId() };
    addMsg(userMsg);
    setInput('');
    setPendingFiles([]);
    setIsLoading(true);
    setIsFirstMsg(false);
    setQuickReplies([]);

    const sid = `stream_${Date.now()}`;
    const botId = generateId();
    let streamed = '';
    let botShown = false;
    firstTokenRef.current = false;

    try {
      const rawReply = await streamClaude(
        fullUserText,
        buildApiHistory(messages),
        buildSystemPrompt(pathname),
        (delta) => {
          if (!firstTokenRef.current) {
            firstTokenRef.current = true;
            setIsLoading(false);
            setStreamingId(sid);
          }
          // Commands like [[SHOW_PROJECT:…]] arrive split across tokens: hide finished ones and any
          // half-received one at the end, so they never flash in the bubble.
          streamed += delta;
          const shown = streamed.replace(/\[\[[\s\S]*?\]\]/g, '').replace(/\[\[(?:(?!\]\])[\s\S])*$|\[$/, '').trimEnd();
          if (!shown) return;
          if (!botShown) {
            botShown = true;
            setMessages(prev => [...prev, { role: 'bot', content: shown, id: botId }]);
            return;
          }
          setMessages(prev => prev.map(m => (m.id === botId ? { ...m, content: shown } as ChatMessage : m)));
        },
      );

      setStreamingId(null);
      const parsed = parseResponse(rawReply);
      const { redirectTo, formData, bookCall } = parsed;
      const projectSlugs = parsed.projectSlugs.filter(isKnownProjectSlug);
      const reply = parsed.reply || (projectSlugs.length ? 'Here are some of our projects 👇' : '');

      if (reply) {
        setMessages(prev => botShown
          ? prev.map(m => (m.id === botId ? { role: 'bot', content: reply, id: botId } : m))
          : [...prev, { role: 'bot', content: reply, id: botId }]);
      } else if (botShown) {
        setMessages(prev => prev.filter(m => m.id !== botId));
      }

      if (!reply && !projectSlugs.length && !bookCall && !formData) {
        addMsg({ role: 'bot', content: "Sorry, I couldn't answer that. Could you rephrase, or reach us on **WhatsApp**?" });
        setQuickReplies(['Show projects', 'Our services', 'Contact us']);
        return;
      }

      if (bookCall) {
        if (!reply) addMsg({ role: 'bot', content: 'Opening the booking calendar! 📅' });
        setQuickReplies(['Show projects', 'Our services', 'Contact us']);
        setTimeout(() => { router.push('/contact?mode=book'); setIsOpen(false); }, 800);
        return;
      }

      if (formData) {
        try { sessionStorage.setItem('chatbot_prefill', JSON.stringify(formData)); } catch {}
        if (typeof window !== 'undefined')
          window.dispatchEvent(new CustomEvent('chatbot-prefill', { detail: formData }));
        if (!reply) addMsg({ role: 'bot', content: 'Opening the contact form ✓' });
        setQuickReplies(['Book a call', 'Show projects', 'Our services']);
        if (pathname !== '/contact') setTimeout(() => router.push('/contact'), 700);
        return;
      }

      if (projectSlugs.length > 0) addMsg({ role: 'projects', slugs: projectSlugs });
      if (reply) setQuickReplies(getQuickReplies(reply));
      if (redirectTo) {
        const target = redirectTo.split('?')[0];
        if (target.replace(/\/+$/, '') !== pathname) setTimeout(() => router.push(redirectTo), 1000);
      }
    } catch (err: unknown) {
      setIsLoading(false);
      setStreamingId(null);
      const msg = err instanceof Error ? err.message : '';
      if (msg.includes('429') || msg.toLowerCase().includes('rate'))
        addMsg({ role: 'bot', content: 'Rate limit reached. Please wait a moment.' });
      else if (msg.includes('529') || msg.toLowerCase().includes('overload'))
        addMsg({ role: 'bot', content: 'Webkik Bot is busy right now. Please try again in a moment!' });
      else
        addMsg({ role: 'bot', content: 'Something went wrong. You can reach us on **WhatsApp** for instant help.' });
      setQuickReplies(['Show projects', 'Book a call', 'Contact us']);
    }
  }, [input, isLoading, streamingId, messages, pathname, router, addMsg, activeId, isFirstMsg, pendingFiles]);

  // ── Regenerate ────────────────────────────────────────────────────────────
  const handleRegenerate = useCallback(() => {
    const lastUser = [...messages].reverse().find(m => m.role === 'user');
    if (!lastUser || lastUser.role !== 'user') return;
    setMessages(prev => {
      const idx = [...prev].reverse().findIndex(m => m.role === 'bot');
      if (idx < 0) return prev;
      return prev.slice(0, prev.length - 1 - idx);
    });
    setTimeout(() => sendMessage(lastUser.content), 50);
  }, [messages, sendMessage]);

  // ── Edit user message ──────────────────────────────────────────────────────
  const handleEditMsg = useCallback((msgId: string, newText: string) => {
    setMessages(prev => {
      const idx = prev.findIndex(m => m.id === msgId);
      if (idx < 0) return prev;
      return prev.slice(0, idx);
    });
    setTimeout(() => sendMessage(newText), 50);
  }, [sendMessage]);

  const handleCallEnded = useCallback((mode: CallMode, secs: number, lead: { name: string } | null) => {
    const time = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`;
    addMsg({
      role: 'bot',
      content: `📞 AI ${mode} call ended · ${time}.${lead ? " Your details are with the Webkik team, we'll call you back soon." : ''} Anything else I can help with?`,
    });
  }, [addMsg]);

  const waLink = `https://wa.me/${WA_NUM}?text=${encodeURIComponent("Hi! I visited Webkik's website and I'd like to discuss a project.")}`;
  const chips     = isFirstMsg ? (calls.voice ? [CALL_CHIP, ...INIT_SUGGESTIONS] : INIT_SUGGESTIONS) : quickReplies;
  const showChips = !isLoading && !streamingId && chips.length > 0;
  const isBusy    = isLoading || !!streamingId;

  return (
    <div className="fixed bottom-6 right-6 z-[100] font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.93 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.93 }}
            transition={{ type: 'spring', damping: 28, stiffness: 370 }}
            className="absolute bottom-[72px] right-0 w-[340px] sm:w-[390px] bg-[#0a0a0a] border border-[#2a2a2a] rounded-2xl shadow-[0_12px_70px_rgba(0,0,0,0.92)] flex flex-col overflow-hidden"
            style={{ maxHeight: 'calc(100vh - 120px)', height: '590px' }}
          >
            {/* Sidebar overlay */}
            <AnimatePresence>
              {showSidebar && (
                <ChatSidebar
                  sessions={sessions}
                  activeId={activeId}
                  onSelect={selectSession}
                  onNew={newChat}
                  onDelete={deleteSessionCb}
                  onRename={renameSession}
                  onPin={pinSession}
                  onClose={() => setShowSidebar(false)}
                />
              )}
            </AnimatePresence>

            {/* Header */}
            <ChatHeader
              onOpenSidebar={() => setShowSidebar(true)}
              onNewChat={newChat}
              onClose={() => setIsOpen(false)}
              onClearChat={clearChat}
              calls={calls}
              onCall={setCallMode}
            />

            {/* Quick actions bar */}
            <div className="px-3 py-2 bg-[#0c0c0c] border-b border-[#1a1a1a] flex gap-2 flex-shrink-0">
              <a href={waLink} target="_blank" rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-1.5 bg-[#111] border border-[#252525] rounded-xl py-2 text-[11px] text-gray-400 hover:text-green-400 hover:border-green-500/40 hover:bg-green-500/5 transition-all group">
                <svg className="w-3.5 h-3.5 group-hover:text-green-400 transition-colors flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp
              </a>
              <button onClick={() => { setIsOpen(false); router.push('/contact'); }}
                className="flex-1 flex items-center justify-center gap-1.5 bg-[#111] border border-[#252525] rounded-xl py-2 text-[11px] text-gray-400 hover:text-blue-400 hover:border-blue-500/40 hover:bg-blue-500/5 transition-all group">
                <svg className="w-3.5 h-3.5 group-hover:text-blue-400 transition-colors flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                Get a Quote
              </button>
            </div>

            {/* Messages */}
            <div className="relative flex-1 min-h-0 flex flex-col">
            <div ref={scrollRef} onScroll={handleScrollMessages}
              className="flex-1 min-h-0 overflow-y-auto p-4 space-y-3 chat-scroll"
              style={{ overscrollBehavior: 'contain' }} onWheel={e => e.stopPropagation()}>

              {messages.map((msg, i) => {
                if (msg.role === 'projects')
                  return <div key={msg.id ?? i}><ProjectSlider slugs={msg.slugs} /></div>;

                const isStreamingThis = !!streamingId && i === messages.length - 1 && msg.role === 'bot';
                const isLastBot = msg.role === 'bot' && i === messages.findLastIndex(m => m.role === 'bot');

                return (
                  <MessageBubble
                    key={msg.id ?? i}
                    msg={msg as (typeof msg) & { role: 'user' | 'bot' }}
                    isStreaming={isStreamingThis}
                    isLast={isLastBot}
                    reaction={msg.id ? reactions[msg.id] ?? null : null}
                    onLike={() => msg.id && setReactions(r => ({ ...r, [msg.id!]: 'like' }))}
                    onDislike={() => msg.id && setReactions(r => ({ ...r, [msg.id!]: 'dislike' }))}
                    onRegenerate={handleRegenerate}
                    onEdit={(newText) => msg.id && handleEditMsg(msg.id, newText)}
                  />
                );
              })}

              {isLoading && <TypingIndicator />}
              <div ref={endRef} />
            </div>

            {/* Scroll to bottom button */}
            <AnimatePresence>
              {showScrollBtn && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}
                  onClick={scrollToBottom}
                  className="absolute bottom-3 right-3 z-10 w-8 h-8 bg-[#1a1a1a] border border-[#333] rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#222] transition-all shadow-lg">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </motion.button>
              )}
            </AnimatePresence>
            </div>

            {/* Suggestion chips */}
            <AnimatePresence>
              {showChips && (
                <motion.div
                  key={isFirstMsg ? 'init' : 'ctx'}
                  initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.18 }}
                  className="px-3 pb-2 pt-2 flex flex-wrap gap-1.5 flex-shrink-0 border-t border-[#1a1a1a]"
                >
                  {chips.map(s => (
                    <button key={s} onClick={() => (s === CALL_CHIP ? setCallMode('voice') : sendMessage(s))}
                      className="text-[11px] text-gray-400 border border-[#2a2a2a] rounded-full px-3 py-1 hover:border-gray-500 hover:text-white hover:bg-white/5 transition-all bg-[#111]">
                      {s}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Input */}
            <ChatInput
              value={input}
              onChange={setInput}
              onSubmit={sendMessage}
              isBusy={isBusy}
              inputRef={inputRef as React.RefObject<HTMLInputElement>}
              onFilesChange={setPendingFiles}
            />

            {/* Footer */}
            <div className="bg-[#0f0f0f] pb-2.5 pt-1 flex justify-center flex-shrink-0">
              <p className="text-[10px] text-gray-600 tracking-wide">
                Powered by <span className="text-gray-500 font-medium">Webkik Services</span>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FAB */}
      <div className="relative flex items-center justify-end">
        <AnimatePresence>
          {!isOpen && (
            <motion.div
              initial={{ opacity: 0, x: 16, scale: 0.88 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 16, scale: 0.88 }}
              transition={{ type: 'spring', damping: 22, stiffness: 300, delay: 0.4 }}
              className="absolute right-[68px] bottom-1 flex items-center gap-2 bg-white text-[#0a0a0a] text-[12px] font-semibold px-4 py-2.5 rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.5)] whitespace-nowrap select-none cursor-pointer"
              onClick={() => setIsOpen(true)}
            >
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse flex-shrink-0" />
              Speak with Webkik Bot
              <span className="absolute right-[-7px] top-1/2 -translate-y-1/2 w-0 h-0 border-t-[7px] border-t-transparent border-b-[7px] border-b-transparent border-l-[7px] border-l-white" />
            </motion.div>
          )}
        </AnimatePresence>
      <motion.button
        whileHover={{ scale: 1.07 }} whileTap={{ scale: 0.93 }}
        onClick={() => setIsOpen(o => !o)}
        className="w-14 h-14 bg-[#0a0a0a] text-white rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.6)] flex items-center justify-center border border-[#333] relative"
        aria-label={isOpen ? 'Close AI chat' : 'Open AI chat'}>
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.svg key="close"
              initial={{ opacity: 0, rotate: -90, scale: 0.7 }} animate={{ opacity: 1, rotate: 0, scale: 1 }} exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
              transition={{ duration: 0.18 }} className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </motion.svg>
          ) : (
            <motion.svg key="open"
              initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.7 }}
              transition={{ duration: 0.18 }} className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </motion.svg>
          )}
        </AnimatePresence>
        {!isOpen && (
          <motion.span
            className="absolute top-0.5 right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-[#0a0a0a]"
            animate={{ scale: [1, 1.35, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}
      </motion.button>
      </div>

      {callMode && (
        <Suspense fallback={null}>
          <AiCallHost mode={callMode} onClose={() => setCallMode(null)} onEnded={handleCallEnded} />
        </Suspense>
      )}

      <style>{`
        .chat-scroll{scrollbar-width:thin;scrollbar-color:#2a2a2a transparent}
        .chat-scroll::-webkit-scrollbar{width:4px}
        .chat-scroll::-webkit-scrollbar-track{background:transparent}
        .chat-scroll::-webkit-scrollbar-thumb{background:#2a2a2a;border-radius:4px}
        .project-slider-scroll{scrollbar-width:thin;scrollbar-color:#2a2a2a transparent}
        .project-slider-scroll::-webkit-scrollbar{height:3px}
        .project-slider-scroll::-webkit-scrollbar-thumb{background:#2a2a2a;border-radius:3px}
      `}</style>
    </div>
  );
};

export default ChatbotWidget;
