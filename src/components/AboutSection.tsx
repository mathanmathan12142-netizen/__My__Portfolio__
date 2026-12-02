import { useState } from 'react';
import { Download, ExternalLink } from 'lucide-react';
import { EDUCATION, PROFILE } from '../data/portfolio';

export function AboutSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="bg-white py-20 md:py-24 border-b border-slate-200">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              {!imgError ? (
                <img
                  src={PROFILE.portraitUrl}
                  alt="Madhanraj D professional headshot"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              ) : (
                <div className="flex aspect-[4/5] w-full flex-col items-center justify-center bg-slate-100 p-8 text-center">
                  <span className="font-display text-2xl font-bold text-slate-900">
                    {PROFILE.name}
                  </span>
                  <span className="mt-1 text-sm text-slate-600">
                    {PROFILE.location}
                  </span>
                </div>
              )}
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
              <span>{PROFILE.name}</span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.location}</span>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              About Me
            </h2>
            <div className="mt-3 h-1 w-12 bg-blue-600" aria-hidden="true" />

            <p className="mt-6 text-lg font-semibold leading-snug text-slate-900">
              {PROFILE.aboutLead}
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {PROFILE.aboutBio}
            </p>

            <div className="mt-8 border-t border-slate-200 pt-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-base font-semibold text-slate-900">
                  {EDUCATION.degree}
                </h3>
                <span className="text-sm font-medium text-slate-600 tabular-nums">
                  {EDUCATION.period}
                </span>
              </div>
              <p className="mt-1 text-sm text-slate-600">{EDUCATION.college}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                <span className="font-medium text-slate-800">Relevant Coursework: </span>
                {EDUCATION.coursework.join(' · ')}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFilename}
                className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-500 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <span>GitHub Repositories</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
