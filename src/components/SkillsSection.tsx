import { SKILL_GROUPS } from '../data/portfolio';

export function SkillsSection() {
  return (
    <section id="skills" className="bg-slate-50 py-20 md:py-24 border-b border-slate-200">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Skills &amp; Expertise
          </h2>
          <div className="mt-3 h-1 w-12 bg-blue-600" aria-hidden="true" />
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Core programming languages, frontend web technologies, Generative AI prototyping, and developer workflows.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILL_GROUPS.map((group, index) => (
            <article
              key={group.id}
              className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-mono text-xs font-medium text-blue-600 tabular-nums">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold text-slate-900">
                  {group.category}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {group.summary}
                </p>
              </div>

              <ul className="mt-6 border-t border-slate-100 pt-4 space-y-2.5">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="text-sm font-medium text-slate-800 flex items-center justify-between"
                  >
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
