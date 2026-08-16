import { education } from "@/data/site";
import { Section } from "@/components/ui/Section";

export function Education() {
  return (
    <Section id="education" number="06" label="Education">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
        <div>
          <h3 className="font-serif text-[1.65rem] leading-tight tracking-[-0.01em]">
            {education.degree}
          </h3>
          <p className="mt-2 text-[15px] text-ink-soft">
            {education.school}
            <span className="text-muted"> · {education.place}</span>
          </p>
        </div>
        <p className="font-mono text-[11px] tracking-[0.08em] text-muted">
          {education.year}
        </p>
      </div>
    </Section>
  );
}
