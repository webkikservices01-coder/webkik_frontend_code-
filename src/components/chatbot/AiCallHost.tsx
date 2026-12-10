"use client";
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import DailyIframe, { type DailyCall } from '@daily-co/daily-js';
import { PopupModal, useCalendlyEventListener } from 'react-calendly';
import { Phone, PhoneOff, Video, X, MessageCircle, CalendarCheck, CheckCircle2 } from 'lucide-react';
import { CALL_API, CALENDLY_URL, WA_NUM, type CallMode } from './services/aiCall';

/* =========================================================
   AiCallHost — live AI voice / video call from the chatbot, powered by Tavus.
   POST /api/ai-call/start on the Webkik backend (it holds the Tavus key) starts a Tavus
   conversation and returns its room link, which we join here with Daily. Voice calls are
   audio-only rooms. During the call the AI can open the Calendly booking calendar (book_meeting)
   or show a WhatsApp button (open_whatsapp): those tool calls arrive as Daily app messages and we
   answer each with conversation.tool_result. save_lead goes straight from Tavus to the backend.
   Hanging up tells the backend to end the conversation.
   ========================================================= */

const clock = (s: number) => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.max(0, s) % 60).padStart(2, '0')}`;
const waLink = (text: string) => `https://wa.me/${WA_NUM}?text=${encodeURIComponent(text)}`;

type Stage = 'ready' | 'connecting' | 'live' | 'ended' | 'error';
type Lead = { name: string; sent: boolean };
type Booking = { name?: string; email?: string };
type TavusEvent = { message_type?: string; event_type?: string; conversation_id?: string; properties?: { name?: string; arguments?: string | Record<string, string>; tool_call_id?: string } };

interface Props {
  mode: CallMode | null; // null = closed
  onClose: () => void;
  /** Called once per finished call, so the chat can note it. */
  onEnded?: (mode: CallMode, seconds: number, lead: Lead | null) => void;
}

const endOnServer = (conversationId: string, keepalive = false) =>
  fetch(`${CALL_API}/api/ai-call/end`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ conversationId }),
    keepalive,
  }).catch(() => {});

export default function AiCallHost({ mode, onClose, onEnded }: Props) {
  const [stage, setStage] = useState<Stage>('ready');
  const [err, setErr] = useState('');
  const [left, setLeft] = useState(0);
  const [used, setUsed] = useState(0);
  const [roomUrl, setRoomUrl] = useState('');
  const [booked, setBooked] = useState(false);
  const [booking, setBooking] = useState<Booking | null>(null);
  const [calendlyOpen, setCalendlyOpen] = useState(false);
  const [waSummary, setWaSummary] = useState('');

  const callBox = useRef<HTMLDivElement | null>(null);
  const daily = useRef<DailyCall | null>(null);

  const convoId = useRef('');
  const startedAt = useRef(0);
  const timer = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const ending = useRef(false);
  const modeRef = useRef<CallMode | null>(mode);
  modeRef.current = mode ?? modeRef.current;

  // Fresh screen every time the call is opened.
  useEffect(() => {
    if (!mode) return;
    setErr('');
    setStage('ready');
  }, [mode]);

  useCalendlyEventListener({
    onEventScheduled: () => {
      setBooked(true);
      setCalendlyOpen(false);
      sendToAi({ event_type: 'conversation.respond', properties: { text: '(I have just booked the consultation on the calendar. Please confirm it in one short sentence.)' } });
    },
  });

  const sendToAi = (msg: { event_type: string; properties: Record<string, unknown> }) => {
    try {
      daily.current?.sendAppMessage({ message_type: 'conversation', conversation_id: convoId.current, ...msg }, '*');
    } catch { /* call already closed */ }
  };

  // The AI called one of its on-screen tools: do it, then hand the result back.
  const runTool = (ev: TavusEvent) => {
    const p = ev.properties || {};
    let args: Record<string, string> = {};
    try { args = typeof p.arguments === 'string' ? JSON.parse(p.arguments || '{}') : (p.arguments || {}); } catch { /* empty */ }
    let output: string;
    if (p.name === 'book_meeting') {
      setBooking({ name: args.name, email: args.email });
      setCalendlyOpen(true);
      output = "The booking calendar is now open on the caller's screen with their details filled in. Ask them to pick a date and time there and confirm.";
    } else if (p.name === 'open_whatsapp') {
      setWaSummary(args.summary || 'I would like to discuss a project.');
      output = "A WhatsApp button is now on the caller's screen. Tell them to tap it and press send.";
    } else {
      return; // other tools are handled by the backend
    }
    if (p.tool_call_id) sendToAi({ event_type: 'conversation.tool_result', properties: { tool_call_id: p.tool_call_id, output, status: 'success' } });
  };

  const leaveRoom = () => {
    const d = daily.current;
    daily.current = null;
    if (d) d.leave().catch(() => {}).finally(() => d.destroy().catch(() => {}));
  };

  const end = useCallback((reason?: string) => {
    if (ending.current) return;
    ending.current = true;
    clearInterval(timer.current);
    const secs = startedAt.current ? Math.round((Date.now() - startedAt.current) / 1000) : 0;
    const wasLive = !!startedAt.current;
    startedAt.current = 0;
    leaveRoom();
    if (convoId.current) endOnServer(convoId.current);
    convoId.current = '';
    setRoomUrl('');
    setCalendlyOpen(false);
    setUsed(secs);
    if (reason) setErr(reason);
    setStage('ended');
    if (wasLive && modeRef.current) onEnded?.(modeRef.current, secs, null);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onEnded]);

  // Join the Tavus room once the call box is on screen.
  useEffect(() => {
    if (stage !== 'live' || !roomUrl || !callBox.current || daily.current) return;
    const frame = DailyIframe.createFrame(callBox.current, {
      iframeStyle: { width: '100%', height: '100%', border: '0', borderRadius: '24px', background: '#000' },
      showLeaveButton: false,
      showFullscreenButton: false,
    });
    daily.current = frame;
    frame.on('app-message', (e) => {
      const ev = e?.data as TavusEvent;
      if (ev?.event_type === 'conversation.tool_call') runTool(ev);
    });
    frame.on('left-meeting', () => end());
    frame.join({ url: roomUrl }).catch(() => end('Could not join the call. Please try again.'));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, roomUrl]);

  useEffect(() => () => { if (startedAt.current || convoId.current) end(); }, [end]);
  useEffect(() => {
    // Leaving the page: end the Tavus conversation so no minutes are wasted.
    const bye = () => { if (convoId.current) endOnServer(convoId.current, true); };
    window.addEventListener('pagehide', bye);
    return () => window.removeEventListener('pagehide', bye);
  }, []);

  const close = () => {
    if (stage === 'live' || stage === 'connecting') end();
    setCalendlyOpen(false);
    onClose();
  };

  const start = async () => {
    if (!mode) return;
    setErr('');
    setStage('connecting');
    ending.current = false;
    setBooked(false);
    setBooking(null);
    setWaSummary('');
    try {
      // Ask for the mic (and camera) first: if the visitor says no, no call minutes are spent.
      try {
        const probe = await navigator.mediaDevices.getUserMedia({ audio: true, video: mode === 'video' });
        probe.getTracks().forEach((t) => t.stop());
      } catch {
        throw new Error(mode === 'video' ? 'Please allow microphone and camera to start the video call.' : 'Please allow the microphone to start the call.');
      }

      const res = await fetch(`${CALL_API}/api/ai-call/start`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode, consent: true }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.url) throw new Error(data.msg || 'The AI call could not start right now. Please try the chat instead.');

      convoId.current = data.conversationId || '';
      setRoomUrl(data.url);
      startedAt.current = Date.now();
      setLeft(data.maxSeconds);
      setStage('live');
      timer.current = setInterval(() => {
        const remaining = data.maxSeconds - Math.round((Date.now() - startedAt.current) / 1000);
        setLeft(remaining);
        if (remaining <= 0) end('Time is up for this call. You can call again or continue in the chat.');
      }, 1000);
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Could not start the call. Please try again.');
      setStage('error');
    }
  };

  if (!mode || typeof document === 'undefined') return null;
  const video = mode === 'video';
  const status =
    stage === 'connecting' ? 'Connecting…'
    : stage === 'ended' ? `Call ended${used ? ` · ${clock(used)}` : ''}`
    : '';

  return createPortal(
    <div className="fixed inset-0 z-[2147483000] flex flex-col text-white font-sans" style={{ background: 'radial-gradient(120% 80% at 50% 0%, #3a0d22 0%, #12060c 55%, #050307 100%)' }} role="dialog" aria-label={video ? 'AI video call' : 'AI voice call'}>
      {/* top bar */}
      <div className="flex items-center justify-between px-4 pt-[max(14px,env(safe-area-inset-top))]">
        <div className="text-xs font-semibold uppercase tracking-[0.2em] opacity-70">{video ? 'AI video call' : 'AI voice call'} · Webkik AI</div>
        {stage === 'live' ? (
          <div className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold tabular-nums">{clock(left)} left</div>
        ) : stage !== 'connecting' && (
          <button type="button" onClick={close} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-full bg-white/10">
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* middle */}
      <div className="relative flex flex-1 min-h-0 flex-col items-center justify-center px-4 py-3 text-center">
        {stage === 'live' && roomUrl ? (
          <div ref={callBox} className="h-full w-full max-w-3xl overflow-hidden rounded-[24px] bg-black shadow-2xl" aria-label={video ? 'Webkik AI video call' : 'Webkik AI voice call'} />
        ) : (
          <>
            <div className="relative grid place-items-center" style={{ width: 170, height: 170 }}>
              <div className={`absolute inset-0 rounded-full ${stage === 'connecting' ? 'animate-pulse' : ''}`} style={{ background: 'radial-gradient(circle, rgba(237,36,96,.45), rgba(237,36,96,0) 70%)' }} />
              <div className="relative grid h-[84%] w-[84%] place-items-center rounded-full bg-white overflow-hidden">
                <img src="/logo.png" alt="Webkik" className="w-[70%] h-auto object-contain" />
              </div>
              <span className="absolute bottom-[6%] right-[8%] rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#A9123F] shadow">AI</span>
            </div>
            <h2 className="mt-6 text-2xl font-bold">Webkik AI</h2>
            <p className="mt-1 text-sm opacity-70">AI assistant for Webkik Services</p>
            {status && <p className="mt-3 text-sm font-medium text-pink-200">{status}</p>}

            {stage === 'ready' && (
              <div className="mt-6 max-w-sm rounded-2xl bg-white/[.06] p-4 text-left text-[13px] leading-relaxed text-white/80">
                You'll talk to an AI, not a person. It answers about Webkik in Hindi or English. {video ? 'Your voice and camera go' : 'Your voice goes'} to
                our AI provider (Tavus) to answer you live, and a text transcript of the call is shared with the Webkik team so they can follow up.{' '}
                <a href="/privacy-policy/" target="_blank" rel="noopener noreferrer" className="underline">Privacy policy</a>
              </div>
            )}
            {(stage === 'error' || (stage === 'ended' && err)) && <p className="mt-4 max-w-sm rounded-xl bg-red-500/15 px-4 py-2 text-sm text-red-100">{err}</p>}
            {stage === 'ended' && !err && (
              <p className="mt-4 flex max-w-sm items-center gap-2 rounded-xl bg-emerald-500/10 px-4 py-2 text-sm text-emerald-200">
                <CheckCircle2 className="h-4 w-4 flex-shrink-0" /> Thanks for calling! The Webkik team will follow up if you shared your number.
              </p>
            )}
          </>
        )}
        {stage === 'live' && booking && !booked && (
          <button type="button" onClick={() => setCalendlyOpen(true)} className="mt-3 flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-2 text-xs font-bold">
            <CalendarCheck className="h-4 w-4" /> Pick a time on the calendar
          </button>
        )}
        {stage === 'live' && waSummary && (
          <a href={waLink(`Hi Webkik! I just spoke with your AI assistant. ${waSummary}`)} target="_blank" rel="noopener noreferrer" className="mt-3 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-xs font-bold text-white">
            <MessageCircle className="h-4 w-4" /> Open WhatsApp with your message
          </a>
        )}
        {booked && (
          <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-emerald-300">
            <CalendarCheck className="h-4 w-4" /> Consultation booked · the invite is in your email
          </p>
        )}
      </div>

      {/* controls */}
      <div className="flex flex-wrap items-center justify-center gap-3 px-6 pb-[max(24px,env(safe-area-inset-bottom))] pt-3">
        {(stage === 'ready' || stage === 'error') && (
          <>
            <button type="button" onClick={close} className="rounded-full bg-white/10 px-6 py-3.5 text-sm font-semibold">Cancel</button>
            <button type="button" onClick={start} className="flex items-center gap-2 rounded-full bg-emerald-500 px-7 py-3.5 text-sm font-bold shadow-lg shadow-emerald-500/30">
              {video ? <Video className="h-5 w-5" /> : <Phone className="h-5 w-5" />} {stage === 'error' ? 'Try again' : 'Start call'}
            </button>
          </>
        )}
        {stage === 'live' && (
          <>
            <button type="button" onClick={() => setCalendlyOpen(true)} className="flex items-center gap-1.5 rounded-full bg-white/15 px-4 py-3 text-xs font-bold">
              <CalendarCheck className="h-4 w-4" /> Book a call
            </button>
            <a href={waLink('Hi Webkik! I just spoke with your AI assistant on the website.')} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 rounded-full bg-[#25D366] px-4 py-3 text-xs font-bold text-white">
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
            <button type="button" onClick={() => end()} aria-label="End call" className="grid h-14 w-14 place-items-center rounded-full bg-red-500 text-white shadow-lg shadow-red-500/40 transition active:scale-95">
              <PhoneOff className="h-6 w-6" />
            </button>
          </>
        )}
        {stage === 'ended' && (
          <>
            <button type="button" onClick={() => setStage('ready')} className="flex items-center gap-2 whitespace-nowrap rounded-full bg-emerald-500 px-6 py-3.5 text-sm font-bold">
              <Phone className="h-4 w-4" /> Call again
            </button>
            <button type="button" onClick={close} className="rounded-full bg-white/10 px-6 py-3.5 text-sm font-semibold">Back to chat</button>
          </>
        )}
      </div>

      <PopupModal url={CALENDLY_URL} open={calendlyOpen} onModalClose={() => setCalendlyOpen(false)} rootElement={document.body} prefill={{ name: booking?.name, email: booking?.email }} />

      <style>{`.calendly-overlay{z-index:2147483600 !important}`}</style>
    </div>,
    document.body
  );
}
