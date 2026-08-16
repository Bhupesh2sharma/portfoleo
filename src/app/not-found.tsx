import Link from "next/link";
import { Container } from "@/components/layout/Container";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center">
      <Container>
        <p className="font-mono text-[11px] tracking-[0.22em] text-muted">
          404
        </p>
        <h1 className="mt-4 font-serif text-5xl italic tracking-[-0.03em] md:text-7xl">
          Page not found
        </h1>
        <p className="mt-6 max-w-sm text-ink-soft">
          That URL does not exist. Head back to the start.
        </p>
        <Link
          href="/"
          className="nav-underline mt-8 inline-block font-mono text-[12px] tracking-[0.14em]"
        >
          Home
        </Link>
      </Container>
    </main>
  );
}
