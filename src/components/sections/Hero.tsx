import { site } from "@/data/site";
import { Container } from "@/components/layout/Container";
import { ImageFrame } from "@/components/ui/ImageFrame";
import { TextLink } from "@/components/ui/TextLink";

const facts = [
  { label: "Currently", value: "SpacedRevision" },
  { label: "Studio", value: "Waglogy, since 2022" },
  { label: "Based in", value: site.location },
  { label: "Looking", value: site.availability },
] as const;

export function Hero() {
  return (
    <section id="top" className="pt-10 md:pt-16">
      <Container>
        <p className="font-mono text-[11px] tracking-[0.22em] text-accent">
          01 <span className="text-muted">— Intro</span>
        </p>

        <div className="mt-6 grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-8">
          <h1 className="font-serif text-[clamp(3.4rem,12vw,8.25rem)] leading-[0.88] tracking-[-0.03em] text-ink lg:col-span-8">
            Bhupesh
            <span className="block italic">Sharma</span>
          </h1>

          <div className="lg:col-span-4 lg:pb-3">
            <ImageFrame
              src={site.photos.portrait}
              alt={site.name}
              label="Portrait"
              hint="/photos/portrait.jpg"
              priority
              sizes="(min-width: 1024px) 20rem, 60vw"
              className="mb-7 aspect-[4/5] w-full max-w-[15rem]"
            />
            <p className="font-mono text-[11px] tracking-[0.18em] text-muted">
              {site.role.toUpperCase()}
            </p>
            <p className="mt-4 max-w-sm text-[1.05rem] leading-7 text-ink-soft">
              I build production web and mobile products. Currently at an EdTech
              startup. Also run a small development studio from Sikkim.
            </p>
            <p className="mt-5 font-mono text-[12px] leading-6 text-muted">
              {site.stackLine}
            </p>
          </div>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-x-8 gap-y-6 border-y border-rule py-6 sm:grid-cols-4 sm:gap-6">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="font-mono text-[10px] tracking-[0.2em] text-muted">
                {fact.label.toUpperCase()}
              </dt>
              <dd className="mt-2 text-[15px] text-ink">{fact.value}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 py-5 font-mono text-[12px] text-ink-soft">
          <TextLink href={`mailto:${site.email}`}>{site.email}</TextLink>
          <TextLink href={site.links.github} external>
            GitHub
          </TextLink>
          <TextLink href={site.links.linkedin} external>
            LinkedIn
          </TextLink>
          <TextLink href={site.phoneHref}>{site.phone}</TextLink>
        </div>
      </Container>
    </section>
  );
}
