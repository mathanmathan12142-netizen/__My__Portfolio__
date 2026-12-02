import { useState } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="bg-[#1E2023] text-white border-b border-white/10"
    >
      <div className="mx-auto max-w-6xl px-6 pt-14 pb-12 md:pt-20 md:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-medium text-blue-400 tracking-wide mb-4">
              {PROFILE.role}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight leading-[1.1] text-white text-balance max-w-2xl">
              {PROFILE.headline}
            </h1>
            <p className="mt-5 text-base sm:text-[17px] leading-relaxed text-slate-300 max-w-xl">
              {PROFILE.tagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-500 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-100 hover:bg-white/10 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Contact Me</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex items-stretch">
            <div className="relative w-full min-h-[320px] lg:h-full overflow-hidden rounded-xl border border-white/10 bg-[#272A2E]">
              {!imgError ? (
                <img
                  src={PROFILE.portraitUrl}
                  alt="Portrait of Madhanraj D in formal suit and tie"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-slate-800 to-slate-900">
                  <span className="font-display text-3xl font-bold text-white">
                    {PROFILE.name}
                  </span>
                  <span className="mt-2 text-sm text-slate-300">
                    B.Tech. CSBS · V.S.B. Engineering College
                  </span>
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-5 py-4">
                <p className="font-display text-sm font-semibold text-white">
                  {PROFILE.name}
                </p>
                <p className="text-xs text-slate-300">{PROFILE.location}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 border-t border-white/10 pt-8">
          <div>
            <p className="text-xs font-medium text-slate-400">Degree Program</p>
            <p className="mt-1 text-sm font-semibold text-white tabular-nums">
              B.Tech. CSBS (2025–2029)
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-400">Institution</p>
            <p className="mt-1 text-sm font-semibold text-white">
              V.S.B. Engineering College
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-400">Core Focus</p>
            <p className="mt-1 text-sm font-semibold text-white">
              Web Dev · Python · GenAI
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-400">Hackathon</p>
            <p className="mt-1 text-sm font-semibold text-white">
              NexusTiQ24 Solo GenAI
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
