import type { ProjectItem } from '../data/portfolio';

interface ProjectVisualProps {
  type: ProjectItem['visualType'];
  title: string;
}

export function ProjectVisual({ type, title }: ProjectVisualProps) {
  if (type === 'responsive-ui') {
    return (
      <div
        className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900 p-5 flex items-center justify-center select-none"
        role="img"
        aria-label={`${title} interface preview`}
      >
        <div className="w-full max-w-[340px] rounded-lg border border-slate-700/80 bg-slate-950 shadow-lg overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-800 px-3 py-2 bg-slate-900/90">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-slate-600" />
              <span className="h-2 w-2 rounded-full bg-slate-600" />
              <span className="h-2 w-2 rounded-full bg-slate-600" />
            </div>
            <div className="h-2 w-24 rounded bg-slate-800" />
            <div className="h-2 w-6 rounded bg-blue-600/80" />
          </div>
          <div className="p-3.5 space-y-3">
            <div className="grid grid-cols-12 gap-2.5 items-center">
              <div className="col-span-7 space-y-1.5">
                <div className="h-2.5 w-24 rounded bg-slate-200" />
                <div className="h-2 w-32 rounded bg-slate-600" />
                <div className="h-5 w-16 rounded bg-blue-600 mt-2" />
              </div>
              <div className="col-span-5 h-16 rounded bg-slate-800 border border-slate-700 flex items-center justify-center">
                <div className="h-7 w-7 rounded bg-blue-500/20 border border-blue-500/40" />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 pt-1">
              <div className="h-10 rounded bg-slate-900 border border-slate-800 p-1.5 space-y-1">
                <div className="h-1.5 w-8 rounded bg-slate-500" />
                <div className="h-1.5 w-12 rounded bg-slate-700" />
              </div>
              <div className="h-10 rounded bg-slate-900 border border-slate-800 p-1.5 space-y-1">
                <div className="h-1.5 w-9 rounded bg-slate-500" />
                <div className="h-1.5 w-10 rounded bg-slate-700" />
              </div>
              <div className="h-10 rounded bg-slate-900 border border-slate-800 p-1.5 space-y-1">
                <div className="h-1.5 w-7 rounded bg-slate-500" />
                <div className="h-1.5 w-11 rounded bg-slate-700" />
              </div>
            </div>
          </div>
        </div>
        <div className="hidden sm:block absolute bottom-4 right-5 w-20 rounded-md border border-slate-700 bg-slate-950 p-2 shadow-xl">
          <div className="h-1.5 w-8 rounded bg-slate-400 mb-1.5" />
          <div className="h-8 rounded bg-slate-800 mb-1.5" />
          <div className="h-1.5 w-12 rounded bg-blue-600" />
        </div>
      </div>
    );
  }

  if (type === 'genai-api') {
    return (
      <div
        className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950 p-5 flex items-center justify-center select-none"
        role="img"
        aria-label={`${title} Python and AI API architecture preview`}
      >
        <div className="w-full max-w-[340px] rounded-lg border border-slate-800 bg-slate-900/90 p-4 space-y-3 font-mono text-[11px]">
          <div className="flex items-center justify-between text-slate-400 border-b border-slate-800 pb-2">
            <span>prototype.py</span>
            <span className="text-blue-400">Python · AI API</span>
          </div>
          <div className="space-y-1.5 text-slate-300 leading-relaxed">
            <div>
              <span className="text-blue-400">def</span>{' '}
              <span className="text-slate-100">generate_response</span>(prompt):
            </div>
            <div className="pl-4 text-slate-400">
              payload = {'{'} &quot;input&quot;: prompt.strip() {'}'}
            </div>
            <div className="pl-4 text-slate-400">
              result = client.models.generate(payload)
            </div>
            <div className="pl-4">
              <span className="text-blue-400">return</span> result.structured_output
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 pt-1">
            <div className="rounded border border-slate-800 bg-slate-950 px-2.5 py-1.5 text-[10px] text-slate-400">
              Input Validation
            </div>
            <div className="rounded border border-blue-500/30 bg-blue-950/30 px-2.5 py-1.5 text-[10px] text-blue-300">
              Structured Output
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'hackathon-flow') {
    return (
      <div
        className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900 p-5 flex items-center justify-center select-none"
        role="img"
        aria-label={`${title} 24-hour GenAI hackathon workflow diagram`}
      >
        <div className="w-full max-w-[340px] space-y-3">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span>NEXUSTIQ24 SOLO SPRINT</span>
            <span className="text-blue-400 tabular-nums">24H BUILD</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-md border border-slate-700 bg-slate-950 p-3 space-y-1.5">
              <div className="text-[10px] font-mono text-slate-400">01</div>
              <div className="text-xs font-medium text-slate-100">User Prompt</div>
              <div className="h-1.5 w-12 rounded bg-slate-700" />
            </div>
            <div className="rounded-md border border-blue-500/50 bg-blue-950/40 p-3 space-y-1.5">
              <div className="text-[10px] font-mono text-blue-300">02</div>
              <div className="text-xs font-medium text-white">GenAI Core</div>
              <div className="h-1.5 w-14 rounded bg-blue-500/70" />
            </div>
            <div className="rounded-md border border-slate-700 bg-slate-950 p-3 space-y-1.5">
              <div className="text-[10px] font-mono text-slate-400">03</div>
              <div className="text-xs font-medium text-slate-100">Action Output</div>
              <div className="h-1.5 w-12 rounded bg-slate-700" />
            </div>
          </div>
          <div className="rounded-md border border-slate-800 bg-slate-950/90 px-3 py-2 flex items-center justify-between text-[11px] text-slate-300">
            <span>Python Logic + API Pipeline</span>
            <span className="font-mono text-slate-400">Solo Entry</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950 p-5 flex items-center justify-center select-none"
      role="img"
      aria-label={`${title} frontend layout architecture preview`}
    >
      <div className="w-full max-w-[340px] rounded-lg border border-slate-800 bg-slate-900 p-3.5 space-y-2.5">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <div className="h-2.5 w-20 rounded bg-slate-200" />
          <div className="flex gap-2">
            <div className="h-2 w-8 rounded bg-slate-700" />
            <div className="h-2 w-8 rounded bg-slate-700" />
            <div className="h-2 w-10 rounded bg-blue-600" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <div className="h-20 rounded bg-slate-950 border border-slate-800 p-2.5 flex flex-col justify-between">
            <div className="h-2 w-14 rounded bg-slate-400" />
            <div className="space-y-1">
              <div className="h-1.5 w-full rounded bg-slate-800" />
              <div className="h-1.5 w-3/4 rounded bg-slate-800" />
            </div>
          </div>
          <div className="h-20 rounded bg-slate-950 border border-slate-800 p-2.5 flex flex-col justify-between">
            <div className="h-2 w-16 rounded bg-blue-400/80" />
            <div className="space-y-1">
              <div className="h-1.5 w-full rounded bg-slate-800" />
              <div className="h-1.5 w-2/3 rounded bg-slate-800" />
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 pt-0.5">
          <span>main · git push origin</span>
          <span>HTML5 / CSS3 / JS</span>
        </div>
      </div>
    </div>
  );
}
