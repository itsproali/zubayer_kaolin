import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { nav, site, socials } from "@/lib/site";
import { icons } from "./social-icons";
import { Year } from "./year";

export function Footer() {
  return (
    <footer className="relative mt-32 overflow-hidden border-t border-line">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-moon/10 blur-3xl" />
      <div className="container-x relative py-20">
        <div className="grid gap-14 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-4xl leading-tight md:text-5xl">
              Bringing the cosmos
              <br />
              <span className="italic text-moon">a little closer.</span>
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm transition hover:border-moon hover:text-moon"
            >
              Start a conversation <ArrowUpRight size={16} />
            </Link>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-mist">Explore</p>
            <ul className="mt-5 space-y-3">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="text-star/80 transition hover:text-moon">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-mist">Follow</p>
            <ul className="mt-5 space-y-3">
              {socials.map((s) => {
                const Icon = icons[s.name];
                return (
                  <li key={s.name}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 text-star/80 transition hover:text-moon"
                    >
                      <Icon /> {s.name}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col justify-between gap-4 border-t border-line pt-8 text-sm text-mist md:flex-row">
          <p>
            © <Year /> {site.name}. All rights reserved.
          </p>
          <p>
            Concept redesign, made with <span className="text-moon" aria-label="love">♥</span> by{" "}
            <a
              href="https://mdali.dev"
              target="_blank"
              rel="noopener"
              className="text-star/80 underline decoration-white/20 underline-offset-4 transition hover:text-moon hover:decoration-moon"
            >
              mdali.dev
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
