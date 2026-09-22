// The chatbot talks to our Cloudflare Worker proxy, which holds the Anthropic API key as a server-side
// secret and streams Claude's reply back. NEVER put the API key in frontend code or a VITE_ variable:
// anything in the website bundle is downloadable by every visitor.
// (The Worker only accepts requests from https://webkik.co.in; override the URL with VITE_CHAT_URL.)
const CHAT_URL =
  (import.meta.env.VITE_CHAT_URL as string | undefined) ?? 'https://webkik-chatbot-proxy.harshwebkik.workers.dev';

export const streamClaude = async (
  userText: string,
  history: { role: 'user' | 'assistant'; content: string }[],
  systemPrompt: string,
  onToken: (delta: string) => void,
): Promise<string> => {
  const res = await fetch(CHAT_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      system: systemPrompt,
      messages: [...history, { role: 'user', content: userText }],
    }),
  });

  if (!res.ok) {
    const e = await res.json().catch(() => ({}));
    throw new Error(`${res.status} ${(e as { error?: { message?: string } })?.error?.message ?? ''}`.trim());
  }

  const reader = res.body!.getReader();
  const decoder = new TextDecoder();
  let fullText = '';
  let buffer = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split('\n');
    buffer = lines.pop() ?? '';
    for (const line of lines) {
      if (!line.startsWith('data: ')) continue;
      const data = line.slice(6).trim();
      if (!data || data === '[DONE]') continue;
      try {
        const parsed = JSON.parse(data);
        if (parsed.type === 'content_block_delta' && parsed.delta?.type === 'text_delta') {
          const token: string = parsed.delta.text;
          fullText += token;
          onToken(token);
        }
      } catch {}
    }
  }
  return fullText;
};

