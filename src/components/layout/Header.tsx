"use client";

import { useEffect, useState } from "react";
import { nav, site } from "@/data/site";
import { Container } from "@/components/layout/Container";
import { TextLink } from "@/components/ui/TextLink";

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b ${
        open
          ? "border-paper/15 bg-ink text-paper"
          : "border-rule bg-paper"
      }`}
    >
      <Container className="flex h-14 items-center justify-between md:h-16">
        <a href="#top" className="font-mono text-[11px] tracking-[0.18em]">
          {site.name.toUpperCase()}
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {nav.map((item) => (
            <TextLink
              key={item.href}
              href={item.href}
              className="font-mono text-[11px] tracking-[0.16em] text-ink-soft"
            >
              {item.label}
            </TextLink>
          ))}
          <TextLink
            href={site.resumeHref}
            className="font-mono text-[11px] tracking-[0.16em]"
          >
            Resume
          </TextLink>
        </nav>

        <button
          type="button"
          className="font-mono text-[11px] tracking-[0.16em] md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-nav"
        >
          {open ? "Close" : "Menu"}
        </button>
      </Container>

      {open ? (
        <div
          id="mobile-nav"
          className="fixed inset-0 top-14 z-40 bg-ink text-paper md:hidden"
        >
          <nav className="flex h-full flex-col justify-between px-5 py-10 sm:px-8">
            <ul className="space-y-5">
              {nav.map((item, index) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="flex items-baseline gap-4"
                    onClick={() => setOpen(false)}
                  >
                    <span className="font-mono text-[11px] tracking-[0.18em] text-paper/50">
                      0{index + 1}
                    </span>
                    <span className="font-serif text-4xl italic">{item.label}</span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={site.resumeHref}
                  className="flex items-baseline gap-4"
                  onClick={() => setOpen(false)}
                >
                  <span className="font-mono text-[11px] tracking-[0.18em] text-paper/50">
                    05
                  </span>
                  <span className="font-serif text-4xl italic">Resume</span>
                </a>
              </li>
            </ul>
            <p className="font-mono text-[11px] tracking-[0.14em] text-paper/55">
              {site.location} · {site.availability}
            </p>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
