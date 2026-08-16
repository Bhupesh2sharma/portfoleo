type Job = {
  company: string;
  kind: string;
  role: string;
  period: string;
  location: string;
  bullets: readonly string[];
};

export function ExperienceItem({ job }: { job: Job }) {
  return (
    <article className="border-b border-rule py-10 first:pt-0 last:border-b-0 last:pb-0">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
        <div>
          <h3 className="font-serif text-[1.65rem] leading-tight tracking-[-0.01em]">
            {job.company}
          </h3>
          <p className="mt-1 text-[15px] text-ink-soft">
            {job.role}
            <span className="text-muted"> · {job.kind}</span>
          </p>
        </div>
        <p className="shrink-0 font-mono text-[11px] tracking-[0.08em] text-muted sm:text-right">
          {job.period}
          {job.location ? (
            <>
              <span className="hidden sm:inline">
                <br />
              </span>
              <span className="sm:hidden"> · </span>
              {job.location}
            </>
          ) : null}
        </p>
      </div>

      <ul className="mt-6 max-w-[40rem] space-y-2.5">
        {job.bullets.map((bullet) => (
          <li
            key={bullet}
            className="relative pl-5 text-[15px] leading-7 text-ink-soft before:absolute before:left-0 before:text-muted before:content-['—']"
          >
            {bullet}
          </li>
        ))}
      </ul>
    </article>
  );
}
