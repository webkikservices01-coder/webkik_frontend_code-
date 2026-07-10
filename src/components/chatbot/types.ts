export type BotMsg      = { role: 'bot';      content: string; id?: string };
export type UserMsg     = { role: 'user';     content: string; id?: string; edited?: boolean };
export type ProjectsMsg = { role: 'projects'; slugs: string[];  id?: string };
export type ChatMessage = BotMsg | UserMsg | ProjectsMsg;

export interface Reaction { msgId: string; type: 'like' | 'dislike' }

export interface ChatSession {
  id: string;
  title: string;
  messages: ChatMessage[];
  createdAt: number;
  updatedAt: number;
  pinned?: boolean;
}

export interface FormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
}

export interface ParsedResponse {
  reply: string;
  redirectTo: string | null;
  projectSlugs: string[];
  formData: FormData | null;
  bookCall: boolean;
}

export interface VoiceState {
  isListening: boolean;
  isSupported: boolean;
  transcript: string;
}

export interface UploadedFile {
  id: string;
  name: string;
  type: string;
  size: number;
  content: string;
  preview?: string;
}
