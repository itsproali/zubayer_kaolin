import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { Reveal } from "./reveal";

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-moon">
      <span className="h-px w-8 bg-moon/60" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  action,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  action?: { href: string; label: string };
}) {
  return (
    <Reveal className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
      <div className="max-w-2xl">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-5 font-display text-4xl leading-[1.05] tracking-tight text-balance md:text-6xl">
          {title}
        </h2>
        {intro && <p className="mt-5 text-lg leading-relaxed text-mist">{intro}</p>}
      </div>
      {action && (
        <Link
          href={action.href}
          className="group inline-flex shrink-0 items-center gap-2 text-sm text-star/80 transition hover:text-moon"
        >
          {action.label}
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </Reveal>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pt-36 pb-16 md:pt-48 md:pb-24">
      <div className="starfield pointer-events-none absolute inset-0 animate-twinkle opacity-60" />
      <div className="pointer-events-none absolute -top-32 right-[-10%] size-[36rem] rounded-full bg-moon/10 blur-3xl" />
      <div className="container-x relative">
        <Reveal>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-6 max-w-4xl font-display text-5xl leading-[1] tracking-tight text-balance md:text-8xl">
            {title}
          </h1>
          {intro && (
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-mist md:text-xl">{intro}</p>
          )}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
