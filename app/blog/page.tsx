import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { formatDate, posts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Journal",
  description: "Gear reviews, deep-zoom lunar mosaics and tools from astrophotographer Zubuyer Kaolin.",
};

export default function BlogPage() {
  const [lead, ...rest] = posts;
  return (
    <>
      <PageHero
        eyebrow="Journal"
        title={
          <>
            Notes from <span className="italic text-moon">the observatory.</span>
          </>
        }
        intro="Reviews, techniques, deep-zoom mosaics and the occasional over-engineered tool."
      />
      <div className="container-x">
        {lead && (
          <Reveal>
            <Link
              href={`/blog/${lead.slug}`}
              className="group grid overflow-hidden rounded-[2rem] border border-line bg-panel lg:grid-cols-[1.3fr_1fr]"
            >
              <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[26rem]">
                {lead.cover && (
                  <Image
                    src={lead.cover}
                    alt=""
                    fill
                    priority
                    sizes="(min-width: 1024px) 60vw, 100vw"
                    className="object-cover transition duration-1000 group-hover:scale-105"
                  />
                )}
              </div>
              <div className="flex flex-col justify-between gap-8 p-8 md:p-12">
                <div>
                  <p className="text-xs uppercase tracking-widest text-moon">Latest · {formatDate(lead.date)}</p>
                  <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">{lead.title}</h2>
                  <p className="mt-5 line-clamp-4 leading-relaxed text-mist">{lead.excerpt}</p>
                </div>
                <span className="inline-flex items-center gap-2 text-sm text-star transition group-hover:text-moon">
                  Read article <ArrowUpRight size={16} className="transition group-hover:rotate-45" />
                </span>
              </div>
            </Link>
          </Reveal>
        )}

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {rest.map((p, i) => (
            <Reveal key={p.slug} delay={0.06 * i} className="h-full">
              <Link
                href={`/blog/${p.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-panel"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  {p.cover && (
                    <Image
                      src={p.cover}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition duration-1000 group-hover:scale-105"
                    />
                  )}
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <p className="text-xs uppercase tracking-widest text-mist">{formatDate(p.date)}</p>
                  <h3 className="mt-3 font-display text-3xl leading-tight transition group-hover:text-moon">{p.title}</h3>
                  <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-mist">{p.excerpt}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </>
  );
}
