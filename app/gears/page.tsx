import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { gearCategories } from "@/lib/gears";

export const metadata: Metadata = {
  title: "Gears",
  description: "The cameras, lenses, telescopes, mounts, tripods and filters Zubuyer Kaolin uses to capture the night sky.",
};

export default function GearsPage() {
  return (
    <>
      <PageHero
        eyebrow="Gears"
        title={
          <>
            The kit behind <span className="italic text-moon">the captures.</span>
          </>
        }
        intro="Curious what I use to capture the night sky? Browse by category below. Purchase links are affiliate links — buying through them supports my work at no extra cost to you."
      >
        <nav className="mt-12 flex flex-wrap gap-2" aria-label="Gear categories">
          {gearCategories.map((c) => (
            <a
              key={c.id}
              href={`#${c.id}`}
              className="rounded-full border border-line px-4 py-2 text-sm text-mist transition hover:border-moon/60 hover:text-star"
            >
              {c.title} <span className="text-mist/60">{c.items.length}</span>
            </a>
          ))}
        </nav>
      </PageHero>

      <div className="container-x space-y-28">
        {gearCategories.map((cat) => (
          <section key={cat.id} id={cat.id} className="scroll-mt-28">
            <Reveal className="mb-10 grid gap-4 border-t border-line pt-10 md:grid-cols-[1fr_1.5fr]">
              <h2 className="font-display text-4xl md:text-5xl">{cat.title}</h2>
              <p className="text-mist md:text-lg">{cat.intro}</p>
            </Reveal>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {cat.items.map((g, i) => (
                <Reveal key={g.name} delay={(i % 3) * 0.06} className="h-full">
                  <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-panel transition hover:border-white/15">
                    <div className="relative aspect-[4/3] bg-gradient-to-b from-white/[0.06] to-transparent">
                      <Image
                        src={g.image}
                        alt={g.name}
                        fill
                        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                        className={`transition duration-700 group-hover:scale-105 ${
                          g.image.endsWith(".png") ? "object-contain p-8" : "object-cover"
                        }`}
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="font-display text-2xl">{g.name}</h3>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-mist">{g.description}</p>
                      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                        {g.link && (
                          <a
                            href={g.link}
                            target="_blank"
                            rel="sponsored noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-star px-4 py-2 font-medium text-ink transition hover:bg-moon"
                          >
                            Buy <ArrowUpRight size={14} />
                          </a>
                        )}
                        {g.review && (
                          <Link href={g.review} className="text-moon hover:text-moon-soft">
                            Read my review
                          </Link>
                        )}
                        {g.alt && (
                          <a
                            href={g.alt.href}
                            target="_blank"
                            rel="sponsored noopener noreferrer"
                            className="text-mist underline decoration-white/20 underline-offset-4 hover:text-star"
                          >
                            {g.alt.label}
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
