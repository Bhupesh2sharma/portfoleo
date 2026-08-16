import { skills } from "@/data/site";
import { Section } from "@/components/ui/Section";

export function Skills() {
  return (
    <Section id="skills" number="05" label="Skills">
      <dl className="border-t border-rule">
        {skills.map((group) => (
          <div
            key={group.label}
            className="grid grid-cols-1 gap-2 border-b border-rule py-5 sm:grid-cols-12 sm:gap-6 sm:py-6"
          >
            <dt className="font-mono text-[11px] tracking-[0.18em] text-muted sm:col-span-3">
              {group.label.toUpperCase()}
            </dt>
            <dd className="text-[15px] leading-7 text-ink-soft sm:col-span-9">
              {group.items.join(", ")}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
