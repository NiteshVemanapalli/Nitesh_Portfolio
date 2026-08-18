/* Small shared primitives + inline icons (no icon library dependency). */

export function Section({ id, label, title, children, className = '' }) {
  return (
    <section id={id} className={`relative z-10 px-5 py-20 sm:px-8 md:py-28 ${className}`}>
      <div className="mx-auto w-full max-w-5xl">
        {(label || title) && (
          <header className="reveal mb-10 md:mb-14">
            {label && (
              <div className="mb-3 flex items-center gap-3">
                <span className="label">{label}</span>
                <span className="h-px flex-1 bg-line" />
              </div>
            )}
            {title && (
              <h2 className="font-display text-4xl leading-[1.05] text-ink sm:text-5xl md:text-[3.25rem]">
                {title}
              </h2>
            )}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}

export function Pill({ children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-line bg-elev px-2.5 py-1 font-mono text-[0.6875rem] tracking-wide text-muted ${className}`}
    >
      {children}
    </span>
  );
}

export function ArrowLink({ href, children, external = true, className = '' }) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer noopener' : undefined}
      className={`group/link inline-flex items-center gap-1.5 text-sm text-ink transition-colors hover:text-accent ${className}`}
    >
      <span className="link-underline">{children}</span>
      <ArrowUpRight className="h-3.5 w-3.5 translate-y-px transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
    </a>
  );
}

/* ---------------------------------- icons --------------------------------- */

export function ArrowUpRight(props) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
      <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function GithubIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 .5C5.73.5.9 5.34.9 11.6c0 4.9 3.16 9.06 7.55 10.53.55.1.75-.24.75-.53v-2.07c-3.07.67-3.72-1.3-3.72-1.3-.5-1.29-1.23-1.63-1.23-1.63-1-.69.08-.67.08-.67 1.1.08 1.69 1.14 1.69 1.14.99 1.7 2.6 1.2 3.23.92.1-.72.39-1.21.7-1.49-2.45-.28-5.02-1.23-5.02-5.46 0-1.21.43-2.2 1.13-2.97-.11-.28-.49-1.4.11-2.92 0 0 .93-.3 3.05 1.13a10.5 10.5 0 0 1 5.55 0c2.12-1.43 3.05-1.13 3.05-1.13.6 1.52.22 2.64.11 2.92.7.77 1.13 1.76 1.13 2.97 0 4.24-2.58 5.18-5.03 5.45.4.34.75 1.02.75 2.06v3.05c0 .3.2.64.76.53a11.11 11.11 0 0 0 7.54-10.53C23.1 5.34 18.27.5 12 .5Z" />
    </svg>
  );
}

export function LinkedinIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M4.98 3.5A2.5 2.5 0 1 0 5 8.5a2.5 2.5 0 0 0-.02-5ZM3 9.5h4v11H3v-11Zm7 0h3.8v1.5h.06c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.77 2.5 4.77 5.75v5.7h-4v-5.05c0-1.2-.02-2.75-1.75-2.75s-2.02 1.31-2.02 2.66v5.14h-4v-11Z" />
    </svg>
  );
}

export function MailIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <rect x="2.75" y="4.75" width="18.5" height="14.5" rx="2.5" />
      <path d="m3.5 7 8.5 6 8.5-6" strokeLinecap="round" />
    </svg>
  );
}

export function DocIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <path d="M14 3.5H7.5A2 2 0 0 0 5.5 5.5v13a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V8.5L14 3.5Z" strokeLinejoin="round" />
      <path d="M13.75 3.75V8.5h4.75" strokeLinejoin="round" />
    </svg>
  );
}

export function SunIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <circle cx="12" cy="12" r="4" />
      <path
        d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.2 5.2l1.4 1.4M17.4 17.4l1.4 1.4M18.8 5.2l-1.4 1.4M6.6 17.4l-1.4 1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MoonIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <path d="M20 14.2A8.2 8.2 0 0 1 9.8 4a8.5 8.5 0 1 0 10.2 10.2Z" strokeLinejoin="round" />
    </svg>
  );
}

export function SendIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <path d="M4.5 12h13m0 0-5-5m5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SparkIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2.5c.9 4.6 2 5.7 6.6 6.6-4.6.9-5.7 2-6.6 6.6-.9-4.6-2-5.7-6.6-6.6 4.6-.9 5.7-2 6.6-6.6ZM18.5 15c.45 2.3 1 2.85 3.3 3.3-2.3.45-2.85 1-3.3 3.3-.45-2.3-1-2.85-3.3-3.3 2.3-.45 2.85-1 3.3-3.3Z" />
    </svg>
  );
}
