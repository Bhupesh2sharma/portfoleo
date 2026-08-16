import { experience } from "@/data/site";
import { ExperienceItem } from "@/components/sections/ExperienceItem";
import { Section } from "@/components/ui/Section";

export function Experience() {
  return (
    <Section id="work" number="03" label="Work">
      <div>
        {experience.map((job) => (
          <ExperienceItem key={job.company} job={job} />
        ))}
      </div>
    </Section>
  );
}
