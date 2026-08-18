import { useEffect, useRef, useState } from 'react';
import { chatSuggestions, fallbackAnswers, profile } from '../content';
import { SendIcon, SparkIcon } from './ui';

/**
 * The API route that proxies to the LLM. Set VITE_CHAT_API to '' to force
 * offline mode (useful for a static GitHub Pages deploy).
 */
const CHAT_API = import.meta.env.VITE_CHAT_API ?? '/api/chat';

function offlineAnswer(question) {
  const q = question.toLowerCase();
  const hit = fallbackAnswers.find((entry) => entry.keys.some((k) => q.includes(k)));
  return (
    hit?.answer ??
    `Good question — that one's easier over email than in a chat box. ${profile.email}, and the sections below cover most of the ground.`
  );
}

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const transcriptRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const el = transcriptRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, busy]);

  async function ask(question) {
    const text = question.trim();
    if (!text || busy) return;

    const history = [...messages, { role: 'user', content: text }];
    setMessages(history);
    setInput('');
    setBusy(true);

    // No endpoint configured → answer locally.
    if (!CHAT_API) {
      await new Promise((r) => setTimeout(r, 420));
      setMessages([...history, { role: 'assistant', content: offlineAnswer(text) }]);
      setBusy(false);
      return;
    }

    try {
      const res = await fetch(CHAT_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history.slice(-10) }),
      });
      if (!res.ok || !res.body) throw new Error(`HTTP ${res.status}`);

      // Stream the reply in as it arrives.
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = '';
      setMessages([...history, { role: 'assistant', content: '' }]);

      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        setMessages([...history, { role: 'assistant', content: acc }]);
      }
      if (!acc.trim()) throw new Error('empty response');
    } catch {
      setMessages([...history, { role: 'assistant', content: offlineAnswer(text) }]);
    } finally {
      setBusy(false);
    }
  }

  const hasTranscript = messages.length > 0;

  return (
    <div className="relative">
      <div
        className="rounded-2xl border border-line bg-elev/70 backdrop-blur-sm"
        style={{ boxShadow: 'var(--shadow)' }}
      >
        <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
          <SparkIcon className="h-3.5 w-3.5 text-accent" />
          <span className="label !text-[0.625rem]">Ask me anything</span>
        </div>

        {hasTranscript && (
          <div
            ref={transcriptRef}
            className="thin-scroll max-h-72 space-y-4 overflow-y-auto px-4 py-4 sm:px-5"
          >
            {messages.map((m, i) => (
              <div key={i} className={m.role === 'user' ? 'text-right' : ''}>
                <div
                  className={
                    m.role === 'user'
                      ? 'inline-block max-w-[85%] rounded-2xl rounded-br-md bg-accent-soft px-3.5 py-2 text-left text-sm text-ink'
                      : 'max-w-[92%] text-sm leading-relaxed whitespace-pre-wrap text-muted'
                  }
                >
                  {m.content ||
                    (busy && i === messages.length - 1 ? (
                      <Dots />
                    ) : null)}
                </div>
              </div>
            ))}
            {busy && messages[messages.length - 1]?.role === 'user' && <Dots />}
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            ask(input);
          }}
          className="flex items-center gap-2 px-3 py-3 sm:px-4"
        >
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Ask ${profile.shortName} about his work…`}
            aria-label="Ask a question"
            className="min-w-0 flex-1 bg-transparent px-1.5 py-1.5 text-[0.9375rem] text-ink outline-none placeholder:text-faint"
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            aria-label="Send question"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-bg transition-opacity disabled:opacity-25"
          >
            <SendIcon className="h-4 w-4" />
          </button>
        </form>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {chatSuggestions.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => ask(s)}
            className="rounded-full border border-line px-3 py-1.5 text-[0.8125rem] text-muted transition-colors hover:border-accent hover:text-accent"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}

function Dots() {
  return (
    <span className="inline-flex items-center gap-1 py-1" aria-label="Thinking">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-faint"
          style={{ animation: `dot-pulse 1.2s ${i * 0.15}s infinite ease-in-out` }}
        />
      ))}
    </span>
  );
}
