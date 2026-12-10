// Live AI voice / video calls go through the Webkik backend (webkik_backend/tavusCall.js), which holds the
// Tavus key and hands the browser only the call room link. Override the URL with VITE_CALL_API_URL.
export const CALL_API =
  (import.meta.env.VITE_CALL_API_URL as string | undefined) ?? 'https://webkik-backend-api.vercel.app';

export const CALENDLY_URL = 'https://calendly.com/webkikservices';
export const WA_NUM = '919868698698';

export type CallMode = 'voice' | 'video';
export type CallAvailability = { voice: boolean; video: boolean };

/** Which calls the backend offers right now (both false until OPENAI_API_KEY is set there). */
export const fetchCallStatus = async (): Promise<CallAvailability> => {
  try {
    const r = await fetch(`${CALL_API}/api/ai-call/status`);
    if (!r.ok) return { voice: false, video: false };
    const d = await r.json();
    return { voice: !!d.voice, video: !!d.video };
  } catch {
    return { voice: false, video: false };
  }
};
