import { ImageFrame } from "@/components/ui/ImageFrame";
import { TextLink } from "@/components/ui/TextLink";

type Project = {
  name: string;
  tagline: string;
  description: string;
  stack: readonly string[];
  image?: string;
  links: readonly { label: string; href: string }[];
};

export function ProjectItem({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <article className="grid grid-cols-1 gap-8 border-b border-rule py-10 first:pt-0 last:border-b-0 last:pb-0 md:grid-cols-12 md:gap-10">
      <div className="md:col-span-7">
        <p className="font-mono text-[11px] tracking-[0.18em] text-accent">
          {number}
        </p>
        <h3 className="mt-3 font-serif text-[2.15rem] leading-none tracking-[-0.02em] md:text-[2.6rem]">
          {project.name}
        </h3>
        <p className="mt-2 text-[15px] italic text-muted">{project.tagline}</p>
        <p className="mt-5 max-w-[40rem] text-[15px] leading-7 text-ink-soft">
          {project.description}
        </p>
        <p className="mt-5 font-mono text-[11px] tracking-[0.06em] text-muted">
          {project.stack.join("  ·  ")}
        </p>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[12px]">
          {project.links.map((link) => (
            <TextLink key={link.href} href={link.href} external>
              {link.label} ↗
            </TextLink>
          ))}
        </div>
      </div>
      <div className="md:col-span-5">
        <ImageFrame
          src={project.image}
          alt={`${project.name} screenshot`}
          label="Screenshot"
          hint={`/photos/projects/${project.name.toLowerCase()}.jpg`}
          sizes="(min-width: 768px) 24rem, 90vw"
          className="aspect-[16/10] w-full"
        />
      </div>
    </article>
  );
}
