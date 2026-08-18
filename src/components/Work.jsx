import { projects } from '../content';
import { ArrowLink, Pill, Section } from './ui';

export default function Work() {
  return (
    <Section id="work" label="Selected work" title="Things I built and shipped">
      <div className="space-y-px">
        {projects.map((p, i) => (
          <article
            key={p.title}
            className="reveal group relative -mx-4 rounded-xl px-4 py-8 transition-colors hover:bg-elev/60 sm:-mx-6 sm:px-6"
            style={{ transitionDelay: `${Math.min(i, 4) * 60}ms` }}
          >
            <div className="pointer-events-none absolute inset-x-4 top-0 h-px bg-line sm:inset-x-6" />

            <div className="grid gap-5 md:grid-cols-[7.5rem_1fr] md:gap-8">
              <div className="flex items-start gap-3 md:flex-col md:gap-2">
                <span className="font-mono text-xs text-faint">{p.year}</span>
                {p.featured && (
                  <span className="font-mono text-[0.625rem] tracking-[0.16em] text-accent uppercase">
                    Featured
                  </span>
                )}
              </div>

              <div>
                <h3 className="font-display text-2xl leading-tight text-ink transition-colors group-hover:text-accent sm:text-[1.75rem]">
                  {p.title}
                </h3>

                <p className="mt-3 max-w-2xl text-[0.9375rem] leading-relaxed text-muted">
                  {p.blurb}
                </p>

                {p.metrics.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5">
                    {p.metrics.map((m) => (
                      <li
                        key={m}
                        className="flex items-center gap-1.5 font-mono text-xs text-ink"
                      >
                        <span className="h-1 w-1 rounded-full bg-accent" />
                        {m}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-5 flex flex-wrap items-center gap-1.5">
                  {p.stack.map((s) => (
                    <Pill key={s}>{s}</Pill>
                  ))}
                </div>

                {p.links.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-5">
                    {p.links.map((l) => (
                      <ArrowLink key={l.label} href={l.href}>
                        {l.label}
                      </ArrowLink>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
