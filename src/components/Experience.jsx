import { experience } from '../content';
import { Section } from './ui';

export default function Experience() {
  return (
    <Section id="experience" label="Experience" title="Where I've done it">
      <ol className="relative">
        <span
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-[5px] w-px bg-line md:left-[calc(9rem+5px)]"
        />

        {experience.map((job, i) => (
          <li
            key={`${job.org}-${job.role}`}
            className="reveal relative grid gap-3 pb-12 pl-7 last:pb-0 md:grid-cols-[9rem_1fr] md:gap-8 md:pl-0"
            style={{ transitionDelay: `${Math.min(i, 5) * 70}ms` }}
          >
            <span
              aria-hidden="true"
              className="absolute top-2 left-0 h-[11px] w-[11px] rounded-full border-2 border-bg bg-line-strong md:left-[9rem]"
            />

            <div className="font-mono text-xs text-faint md:pt-1 md:text-right">
              {job.period}
            </div>

            <div className="md:pl-7">
              <h3 className="text-[1.0625rem] font-medium text-ink">{job.role}</h3>
              <p className="mt-0.5 text-sm text-muted">
                {job.org}
                <span className="text-faint"> · {job.location}</span>
              </p>
              <ul className="mt-3.5 space-y-2">
                {job.points.map((pt) => (
                  <li
                    key={pt}
                    className="relative pl-4 text-[0.9375rem] leading-relaxed text-muted before:absolute before:top-[0.6875em] before:left-0 before:h-1 before:w-1 before:rounded-full before:bg-line-strong"
                  >
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
