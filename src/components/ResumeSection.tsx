import { useState } from 'react';
import { Download, Eye, EyeOff, FileText } from 'lucide-react';
import { EXPERIENCES, PROFILE } from '../data/portfolio';

export function ResumeSection() {
  const [showPreview, setShowPreview] = useState(false);

  return (
    <section id="resume" className="bg-slate-50 py-20 md:py-24 border-b border-slate-200">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Experience &amp; Resume
            </h2>
            <div className="mt-3 h-1 w-12 bg-blue-600" aria-hidden="true" />
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Practical internship exposure, Python and AI project training, and hackathon achievements.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setShowPreview((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {showPreview ? (
                <>
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                  <span>Hide PDF Preview</span>
                </>
              ) : (
                <>
                  <Eye className="h-4 w-4" aria-hidden="true" />
                  <span>Preview Resume</span>
                </>
              )}
            </button>

            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFilename}
              className="inline-flex items-center gap-2 rounded-md bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume (PDF)</span>
            </a>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {EXPERIENCES.map((item, idx) => (
            <div
              key={item.id}
              className="rounded-xl border border-slate-200 bg-white p-6"
            >
              <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                <span className="font-medium text-blue-600">{item.context}</span>
                <span className="font-mono tabular-nums">0{idx + 1}</span>
              </div>
              <h3 className="mt-2.5 font-display text-lg font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {showPreview && (
          <div className="mt-10 rounded-xl border border-slate-200 bg-white overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3 bg-slate-50">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-800">
                <FileText className="h-4 w-4 text-blue-600" aria-hidden="true" />
                <span>{PROFILE.resumeFilename}</span>
              </div>
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFilename}
                className="text-xs font-semibold text-blue-600 hover:text-blue-700 whitespace-nowrap shrink-0"
              >
                Download PDF
              </a>
            </div>
            <iframe
              src={PROFILE.resumeUrl}
              title="Madhanraj D Resume PDF"
              className="h-[680px] w-full bg-slate-100"
            />
          </div>
        )}
      </div>
    </section>
  );
}
