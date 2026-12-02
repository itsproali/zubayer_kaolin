import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LightboxGallery } from "@/components/lightbox-gallery";
import { PageHero } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { astro, posts, size } from "@/lib/content";

export const metadata: Metadata = {
  title: "Astrophotography",
  description: "Galaxies, nebulae, the moon and the sun — captured from Bangladesh with home-built telescopes.",
};

export default function AstroPage() {
  const items = astro.map((a) => ({
    ...size(a.src),
    src: a.src,
    title: a.title,
    category: a.category,
    meta: [a.category, a.date].filter(Boolean).join(" · "),
  }));
  const deepZooms = posts.filter((p) => p.deepzoom);

  return (
    <>
      <PageHero
        eyebrow="Astrophotography"
        title={
          <>
            Nothing beats staring into the <span className="italic text-moon">vast cosmos.</span>
          </>
        }
        intro="A collection of deep-sky objects, lunar mosaics and solar captures — many photographed from a light-polluted rooftop in Dhaka."
      />
      <section className="container-x">
        <LightboxGallery items={items} filterable />
      </section>

      {deepZooms.length > 0 && (
        <section className="container-x pt-28">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.25em] text-moon">Interactive</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl">Explore the moon in gigapixel detail</h2>
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {deepZooms.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="group flex items-center justify-between rounded-2xl border border-line p-7 transition hover:border-moon/50 hover:bg-white/[0.02]"
              >
                <div>
                  <p className="font-display text-3xl">{p.title}</p>
                  <p className="mt-2 line-clamp-2 text-sm text-mist">{p.excerpt}</p>
                </div>
                <ArrowUpRight className="ml-6 shrink-0 text-mist transition group-hover:rotate-45 group-hover:text-moon" />
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
