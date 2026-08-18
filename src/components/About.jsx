import { education, skills, strengths } from '../content';
import { Pill, Section } from './ui';

export default function About() {
  return (
    <Section id="about" label="About" title="How I work">
      <div className="grid gap-x-10 gap-y-12 md:grid-cols-2">
        {strengths.map((s, i) => (
          <div
            key={s.title}
            className="reveal"
            style={{ transitionDelay: `${Math.min(i, 4) * 70}ms` }}
          >
            <div className="mb-3 flex items-baseline gap-3">
              <span className="font-mono text-[0.6875rem] text-accent">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="text-[1.0625rem] font-medium text-ink">{s.title}</h3>
            </div>
            <p className="text-[0.9375rem] leading-relaxed text-muted">{s.body}</p>
          </div>
        ))}
      </div>

      <div className="reveal mt-16 border-t border-line pt-10">
        <h3 className="label mb-6">Toolkit</h3>
        <div className="space-y-5">
          {skills.map((group) => (
            <div key={group.group} className="grid gap-2.5 sm:grid-cols-[8rem_1fr] sm:gap-5">
              <span className="pt-1 font-mono text-xs text-faint">{group.group}</span>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <Pill key={item}>{item}</Pill>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="reveal mt-14 border-t border-line pt-10">
        <h3 className="label mb-6">Education</h3>
        {education.map((e) => (
          <div key={e.school} className="grid gap-1 sm:grid-cols-[8rem_1fr] sm:gap-5">
            <span className="pt-0.5 font-mono text-xs text-faint">{e.period}</span>
            <div>
              <p className="text-[1.0625rem] font-medium text-ink">{e.degree}</p>
              <p className="mt-0.5 text-sm text-muted">
                {e.school}
                {e.detail && <span className="text-faint"> · {e.detail}</span>}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
