export default function ProjectCard({
  title,
  category,
  summary,
  outcome,
  stack = [],
  demoUrl,
  repoUrl,
}) {
  return (
    <article className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-6 shadow-xs transition-all duration-150 hover:border-blue-300 hover:shadow-sm">
      <div>
        {category && (
          <span className="inline-block rounded border border-blue-200 bg-blue-50 px-2.5 py-0.5 font-mono text-xs font-medium text-blue-700">
            {category}
          </span>
        )}

        <h3 className="mt-3 text-lg font-semibold tracking-tight text-slate-900">
          {title}
        </h3>

        {summary && (
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {summary}
          </p>
        )}

        {outcome && (
          <div className="mt-4 rounded-md border border-slate-200 bg-slate-50 p-3">
            <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
              Outcome
            </p>
            <p className="mt-1 text-sm font-medium text-slate-800">{outcome}</p>
          </div>
        )}
      </div>

      <div className="mt-6">
        {stack.length > 0 && (
          <ul className="flex flex-wrap gap-1.5" aria-label="Technology stack">
            {stack.map((tech) => (
              <li
                key={tech}
                className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-xs text-slate-700"
              >
                {tech}
              </li>
            ))}
          </ul>
        )}

        {(demoUrl || repoUrl) && (
          <div className="mt-4 flex items-center gap-4 border-t border-slate-100 pt-4 text-sm font-medium">
            {demoUrl && (
              <a
                href={demoUrl}
                target="_blank"
                rel="noreferrer"
                className="text-blue-600 transition-colors hover:text-blue-700"
              >
                Live Demo &rarr;
              </a>
            )}
            {repoUrl && (
              <a
                href={repoUrl}
                target="_blank"
                rel="noreferrer"
                className="text-slate-600 transition-colors hover:text-slate-900"
              >
                Source Code
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
