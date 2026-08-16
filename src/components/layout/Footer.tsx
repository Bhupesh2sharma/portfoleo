import { site } from "@/data/site";
import { Container } from "@/components/layout/Container";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-paper/15 bg-ink">
      <Container className="flex flex-col gap-3 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-[11px] tracking-[0.14em] text-paper/45">
          © {year} {site.name}
        </p>
        <p className="font-mono text-[11px] tracking-[0.14em] text-paper/45">
          {site.location}
        </p>
      </Container>
    </footer>
  );
}
