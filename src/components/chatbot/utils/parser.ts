import type { ParsedResponse, FormData } from '../types';

export const parseResponse = (text: string): ParsedResponse => {
  const redirectMatch = text.match(/\[\[REDIRECT:([^\]]+)\]\]/);
  const projectMatch  = text.match(/\[\[SHOW_PROJECT:([^\]]+)\]\]/);
  const fillMatch     = text.match(/\[\[FILL_FORM:([\s\S]*?)\]\]/);
  const bookCall      = /\[\[BOOK_CALL\]\]/.test(text);

  const clean = text
    .replace(/\[\[REDIRECT:[^\]]+\]\]/g, '')
    .replace(/\[\[SHOW_PROJECT:[^\]]+\]\]/g, '')
    .replace(/\[\[FILL_FORM:[\s\S]*?\]\]/g, '')
    .replace(/\[\[BOOK_CALL\]\]/g, '')
    .trim();

  let formData: FormData | null = null;
  if (fillMatch) {
    try { formData = JSON.parse(fillMatch[1].trim()); }
    catch {
      const raw = fillMatch[1];
      const get = (k: string) => raw.match(new RegExp(`"${k}"\\s*:\\s*"([^"]*)"`, 'i'))?.[1] ?? '';
      const name = get('name'), email = get('email');
      if (name || email)
        formData = { name, email, phone: get('phone'), company: get('company'), message: get('message') };
    }
  }

  return {
    reply: clean,
    redirectTo: redirectMatch?.[1]?.trim() ?? null,
    projectSlugs: projectMatch ? projectMatch[1].split(',').map(s => s.trim()).filter(Boolean) : [],
    formData,
    bookCall,
  };
};

export const buildApiHistory = (messages: import('../types').ChatMessage[]) =>
  messages
    .filter((m): m is import('../types').UserMsg | import('../types').BotMsg =>
      m.role === 'user' || m.role === 'bot')
    .slice(-8)
    .map(m => ({
      role: m.role === 'bot' ? 'assistant' : 'user' as const,
      content: m.content.replace(/\[\[[\s\S]*?\]\]/g, '').trim(),
    }));

export const getQuickReplies = (botMessage: string): string[] => {
  const t = botMessage.toLowerCase();
  if (/book|calendly|calendar|slot|schedule/.test(t))    return ['Show web projects', 'UI/UX projects', 'Contact Webkik'];
  if (/seo|search engine|ranking|keyword/.test(t))       return ['Show SEO work', 'SEO pricing?', 'Book a call'];
  if (/ui.ux|figma|wireframe|prototype|design/.test(t))  return ['Show UI/UX projects', 'Web dev services', 'Book a call'];
  if (/web dev|website|react|next\.js|wordpress/.test(t)) return ['Show web projects', 'UI/UX services', 'Get a quote'];
  if (/mobile|app|react native|ios|android/.test(t))     return ['Show mobile apps', 'App dev pricing?', 'Book a call'];
  if (/ecommerce|shopify|online store|cart/.test(t))     return ['Show ecommerce work', 'Web projects', 'Contact us'];
  if (/marketing|google ads|meta ads|ppc|campaign/.test(t)) return ['Show marketing work', 'SEO services', 'Book a call'];
  if (/branding|logo|identity|brand/.test(t))            return ['Show branding work', 'UI/UX services', 'Get a quote'];
  if (/price|cost|budget|rate|package/.test(t))          return ['Get a quote', 'Book a call', 'Contact us'];
  if (/project|portfolio|work|case/.test(t))             return ['Web projects', 'UI/UX projects', 'Contact us'];
  if (/contact|phone|whatsapp|email|address/.test(t))    return ['Fill contact form', 'Book a call', 'Show projects'];
  if (/service|offer|provide|speciali/.test(t))          return ['Show projects', 'Book a consultation', 'Contact us'];
  return ['Show projects', 'Book a consultation', 'Contact us'];
};
