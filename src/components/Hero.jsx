import { useEffect, useRef, useState } from 'react';
import { greetings, highlights, profile } from '../content';
import Chat from './Chat';
import { GithubIcon, LinkedinIcon, MailIcon } from './ui';

/** Types a word out, holds, deletes, moves to the next. */
function useTypewriter(words, { typeMs = 90, deleteMs = 45, holdMs = 1900 } = {}) {
  // Start fully typed so the line is never blank on first paint.
  const [text, setText] = useState(words[0]);
  const state = useRef({ i: 0, char: words[0].length, deleting: true });

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setText(words[0]);
      return;
    }

    let timer;
    const tick = () => {
      const s = state.current;
      const word = words[s.i];
      let delay = typeMs;

      if (s.deleting) {
        s.char -= 1;
        delay = deleteMs;
      } else {
        s.char += 1;
      }
      setText(word.slice(0, s.char));

      if (!s.deleting && s.char === word.length) {
        s.deleting = true;
        delay = holdMs;
      } else if (s.deleting && s.char === 0) {
        s.deleting = false;
        s.i = (s.i + 1) % words.length;
        delay = 420;
      }
      timer = setTimeout(tick, delay);
    };

    timer = setTimeout(tick, holdMs);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return text;
}

export default function Hero() {
  const greeting = useTypewriter(greetings);

  return (
    <section id="top" className="relative overflow-hidden px-5 pt-32 pb-16 sm:px-8 sm:pt-40 md:pb-24">
      {/* ambient glow */}
      <div
        aria-hidden="true"
        className="aurora pointer-events-none absolute -top-40 left-1/2 -z-0 h-[38rem] w-[52rem] -translate-x-1/2 rounded-full opacity-70 blur-3xl"
        style={{
          background:
            'radial-gradient(closest-side, var(--glow), transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-5xl">
        <p className="label mb-5 flex items-center gap-2.5">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
          {profile.location} · {profile.availability}
        </p>

        <h1 className="font-display text-[3.25rem] leading-[0.98] text-ink sm:text-7xl md:text-[5.5rem]">
          <span className="block text-muted">
            {greeting}
            <span className="caret" aria-hidden="true" />
          </span>
          <span className="block">I&apos;m {profile.shortName}.</span>
        </h1>

        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
          {profile.tagline}
        </p>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted/90">
          {profile.intro}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-2.5">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-medium text-bg transition-opacity hover:opacity-85"
          >
            <MailIcon className="h-4 w-4" />
            Get in touch
          </a>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-muted transition-colors hover:border-accent hover:text-accent"
          >
            <GithubIcon className="h-4 w-4" />
            GitHub
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-muted transition-colors hover:border-accent hover:text-accent"
          >
            <LinkedinIcon className="h-4 w-4" />
            LinkedIn
          </a>
        </div>

        <div className="mt-14">
          <Chat />
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-10 sm:grid-cols-4">
          {highlights.map((h) => (
            <div key={h.label} className="reveal">
              <dt className="font-display text-3xl text-ink sm:text-4xl">{h.value}</dt>
              <dd className="mt-1.5 text-[0.8125rem] leading-snug text-faint">{h.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
