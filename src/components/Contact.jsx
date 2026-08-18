import { profile } from '../content';
import { DocIcon, GithubIcon, LinkedinIcon, MailIcon } from './ui';

const year = new Date().getFullYear();

export default function Contact() {
  return (
    <footer id="contact" className="relative z-10 overflow-hidden px-5 pt-20 pb-12 sm:px-8 md:pt-28">
      <div
        aria-hidden="true"
        className="aurora pointer-events-none absolute -bottom-56 left-1/2 h-[30rem] w-[46rem] -translate-x-1/2 rounded-full opacity-60 blur-3xl"
        style={{ background: 'radial-gradient(closest-side, var(--glow), transparent 72%)' }}
      />

      <div className="relative mx-auto w-full max-w-5xl">
        <div className="reveal">
          <span className="label">Contact</span>
          <h2 className="mt-4 max-w-3xl font-display text-4xl leading-[1.05] text-ink sm:text-5xl md:text-[3.5rem]">
            If you&apos;re building something that has to work in production, I&apos;d like to hear
            about it.
          </h2>

          <a
            href={`mailto:${profile.email}`}
            className="mt-8 inline-block font-display text-2xl text-accent sm:text-3xl"
          >
            <span className="link-underline">{profile.email}</span>
          </a>
        </div>

        <div className="reveal mt-12 flex flex-wrap items-center gap-2.5">
          <FooterLink href={`mailto:${profile.email}`} icon={MailIcon} label="Email" />
          <FooterLink href={profile.links.linkedin} icon={LinkedinIcon} label="LinkedIn" />
          <FooterLink href={profile.links.github} icon={GithubIcon} label="GitHub" />
          <FooterLink href={profile.links.resume} icon={DocIcon} label="Resume" />
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs text-faint">
            © {year} {profile.name}
          </p>
          <p className="font-mono text-xs text-faint">
            {profile.location} · Built with React &amp; Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ href, icon: Icon, label }) {
  const external = !href.startsWith('mailto:');
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer noopener' : undefined}
      className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-muted transition-colors hover:border-accent hover:text-accent"
    >
      <Icon className="h-4 w-4" />
      {label}
    </a>
  );
}
