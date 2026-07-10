import type { ChatSession, ChatMessage } from '../types';

const SESSIONS_KEY = 'webkik_chat_sessions';
const ACTIVE_KEY   = 'webkik_active_session';

const genId = () => `sess_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

export const generateId = () => `msg_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

export const loadSessions = (): ChatSession[] => {
  try {
    const raw = localStorage.getItem(SESSIONS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
};

export const saveSessions = (sessions: ChatSession[]) => {
  try { localStorage.setItem(SESSIONS_KEY, JSON.stringify(sessions)); } catch {}
};

export const getActiveSessionId = (): string | null => {
  try { return localStorage.getItem(ACTIVE_KEY); } catch { return null; }
};

export const setActiveSessionId = (id: string) => {
  try { localStorage.setItem(ACTIVE_KEY, id); } catch {}
};

export const createSession = (firstMessage?: string): ChatSession => ({
  id: genId(),
  title: firstMessage ? firstMessage.slice(0, 40) + (firstMessage.length > 40 ? '…' : '') : 'New Chat',
  messages: [],
  createdAt: Date.now(),
  updatedAt: Date.now(),
});

export const updateSession = (
  sessions: ChatSession[],
  id: string,
  messages: ChatMessage[],
  title?: string,
): ChatSession[] =>
  sessions.map(s =>
    s.id === id
      ? { ...s, messages, updatedAt: Date.now(), ...(title ? { title } : {}) }
      : s,
  );

export const deleteSession = (sessions: ChatSession[], id: string): ChatSession[] =>
  sessions.filter(s => s.id !== id);
