import { Container } from "@/components/layout/Container";

type SectionProps = {
  id: string;
  number: string;
  label: string;
  children: React.ReactNode;
};

export function Section({ id, number, label, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-rule">
      <Container className="grid grid-cols-1 gap-10 py-16 md:gap-14 md:py-24 lg:grid-cols-12 lg:gap-8">
        <header className="lg:col-span-3">
          <div className="lg:sticky lg:top-28">
            <p className="font-mono text-[11px] tracking-[0.22em] text-accent">
              {number}
            </p>
            <h2 className="mt-2 font-serif text-[1.85rem] italic leading-none text-ink md:text-[2.15rem]">
              {label}
            </h2>
          </div>
        </header>
        <div className="lg:col-span-9">{children}</div>
      </Container>
    </section>
  );
}
