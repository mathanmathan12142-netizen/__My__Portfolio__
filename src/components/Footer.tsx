import { PROFILE } from '../data/portfolio';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1E2023] text-slate-300 border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-6 py-8">
        <div className="text-xs text-slate-400">
          <span>&copy; {currentYear} {PROFILE.name}. All rights reserved.</span>
          <span className="mx-2 text-slate-600" aria-hidden="true">·</span>
          <span>{PROFILE.location}</span>
        </div>

        <nav aria-label="Footer links" className="flex flex-wrap items-center gap-6 text-xs font-medium">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Email
          </a>
          <a
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeFilename}
            className="text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            Resume PDF
          </a>
        </nav>
      </div>
    </footer>
  );
}
