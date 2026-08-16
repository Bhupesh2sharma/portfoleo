import { about } from "@/data/site";
import { Section } from "@/components/ui/Section";

export function About() {
  return (
    <Section id="about" number="02" label="Note">
      <div className="max-w-[38rem] space-y-5 text-[1.05rem] leading-8 text-ink-soft">
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </Section>
  );
}
