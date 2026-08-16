import { site } from "@/data/site";
import { Container } from "@/components/layout/Container";
import { TextLink } from "@/components/ui/TextLink";

export function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-ink bg-ink text-paper"
    >
      <Container className="grid grid-cols-1 gap-10 py-16 md:gap-14 md:py-24 lg:grid-cols-12 lg:gap-8">
        <header className="lg:col-span-3">
          <div className="lg:sticky lg:top-28">
            <p className="font-mono text-[11px] tracking-[0.22em] text-paper/45">
              07
            </p>
            <h2 className="mt-2 font-serif text-[1.85rem] italic leading-none md:text-[2.15rem]">
              Contact
            </h2>
          </div>
        </header>

        <div className="lg:col-span-9">
          <p className="max-w-[34rem] text-[1.05rem] leading-8 text-paper/70">
            If you have a role or a project that needs someone who can work
            across the stack — from the database to the release — write to me.
          </p>

          <a
            href={`mailto:${site.email}`}
            className="nav-underline mt-8 inline-block font-serif text-[clamp(1.5rem,4.2vw,2.6rem)] italic leading-tight tracking-[-0.02em]"
          >
            {site.email}
          </a>

          <ul className="mt-10 space-y-3 font-mono text-[12px] tracking-[0.04em] text-paper/70">
            <li>
              <TextLink href={site.phoneHref}>{site.phone}</TextLink>
            </li>
            <li>
              <TextLink href={site.links.github} external>
                github.com/Bhupesh2sharma
              </TextLink>
            </li>
            <li>
              <TextLink href={site.links.linkedin} external>
                linkedin.com/in/bhupesh-sharma
              </TextLink>
            </li>
            <li>
              <TextLink href={site.resumeHref}>Download resume</TextLink>
            </li>
          </ul>
        </div>
      </Container>
    </section>
  );
}
