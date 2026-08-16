import { projects } from "@/data/site";
import { ProjectItem } from "@/components/sections/ProjectItem";
import { Section } from "@/components/ui/Section";

export function Projects() {
  return (
    <Section id="projects" number="04" label="Projects">
      <div>
        {projects.map((project, index) => (
          <ProjectItem
            key={project.name}
            index={index}
            project={project}
          />
        ))}
      </div>
    </Section>
  );
}
