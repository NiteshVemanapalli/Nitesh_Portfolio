import { publications } from '../content';
import { ArrowLink, Section } from './ui';

export default function Research() {
  if (!publications.length) return null;

  return (
    <Section id="research" label="Research" title="Published work">
      <ul className="space-y-px">
        {publications.map((p, i) => (
          <li
            key={p.title}
            className="reveal group relative -mx-4 rounded-xl px-4 py-6 transition-colors hover:bg-elev/60 sm:-mx-6 sm:px-6"
            style={{ transitionDelay: `${Math.min(i, 5) * 60}ms` }}
          >
            <div className="pointer-events-none absolute inset-x-4 top-0 h-px bg-line sm:inset-x-6" />
            <div className="grid gap-3 md:grid-cols-[5rem_1fr] md:gap-8">
              <span className="font-mono text-xs text-faint md:pt-1">{p.year}</span>
              <div>
                <h3 className="text-[1.0625rem] leading-snug font-medium text-ink transition-colors group-hover:text-accent">
                  {p.title}
                </h3>
                {p.authors && <p className="mt-1.5 text-sm text-muted">{p.authors}</p>}
                <p className="mt-1 font-mono text-xs text-faint">{p.venue}</p>
                {p.href && (
                  <div className="mt-3">
                    <ArrowLink href={p.href}>Read paper</ArrowLink>
                  </div>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
