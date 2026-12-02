import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Eyebrow, SectionHeading } from "@/components/ui";
import { ProductCard } from "@/components/product-card";
import { YouTube } from "@/components/youtube";
import { astro, art, formatDate, portrait, posts, products } from "@/lib/content";
import { featuredOn, site, videos } from "@/lib/site";

const pick = (title: string) => astro.find((a) => a.title === title)!;

const selected = [
  { ...pick("Andromeda Galaxy (M31)"), span: "md:col-span-2 md:row-span-2" },
  { ...pick("Rosette Nebula"), span: "" },
  { ...pick("Waning Gibbous Moon"), span: "" },
  { ...pick("Crescent Nebula"), span: "" },
  { ...pick("Giant Sunspot"), span: "" },
  { ...pick("Tarantula Nebula (NGC 2070)"), span: "" },
];

const stats = [
  { value: "2019", label: "Built his first imaging telescope" },
  { value: "1st", label: "Prize — DarkSky International “Capture the Dark”" },
  { value: "20+", label: "Years in digital art & animation" },
  { value: "Millions", label: "People reached worldwide" },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="grain relative flex min-h-[100svh] items-end overflow-hidden">
        <Image
          src="/images/about/ZK_website_Image_01.jpg"
          alt="Zubuyer Kaolin setting up his telescope under the moon"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[58%_center] opacity-90 md:object-[70%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-ink/10 to-transparent" />

        <div className="container-x relative pb-16 md:pb-24">
          <Reveal>
            <Eyebrow>{site.location}</Eyebrow>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-6 font-display text-[clamp(3.5rem,11vw,10rem)] leading-[0.9] tracking-tight">
              Zubuyer
              <br />
              <span className="italic text-moon-soft">Kaolin</span>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <p className="max-w-xl text-lg leading-relaxed text-star/80 md:text-xl">
                Filmmaker, animator, inventor and award-winning astrophotographer — telling stories of the
                cosmos with telescopes he designs and builds himself.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/astro"
                  className="group inline-flex items-center gap-2 rounded-full bg-star px-6 py-3.5 text-sm font-medium text-ink transition hover:bg-moon"
                >
                  View the gallery
                  <ArrowRight size={16} className="transition group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm backdrop-blur transition hover:border-moon hover:text-moon"
                >
                  Shop prints
                </Link>
              </div>
            </div>
          </Reveal>
          <div className="mt-16 hidden items-center gap-3 text-xs uppercase tracking-[0.25em] text-mist md:flex">
            <ArrowDown size={14} className="animate-bounce" /> Scroll to explore
          </div>
        </div>
      </section>

      {/* FEATURED ON */}
      <section className="border-y border-line py-8">
        <div className="container-x flex flex-col gap-6 md:flex-row md:items-center">
          <p className="shrink-0 text-xs uppercase tracking-[0.25em] text-mist">Featured on</p>
          <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
            <div className="flex w-max animate-marquee gap-14">
              {[...featuredOn, ...featuredOn].map((f, i) => (
                <span key={i} className="whitespace-nowrap font-display text-2xl text-star/70 md:text-3xl">
                  {f}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="container-x py-28 md:py-40">
        <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <Reveal className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
              <Image
                src={portrait}
                alt="Portrait of Zubuyer Kaolin"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-4 rounded-2xl border border-line bg-ink/80 px-5 py-4 backdrop-blur-xl md:-right-8">
              <p className="text-xs uppercase tracking-widest text-mist">Shooting from</p>
              <p className="mt-1 font-display text-2xl">a rooftop in Dhaka</p>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <Eyebrow>About</Eyebrow>
              <h2 className="mt-6 font-display text-4xl leading-[1.08] tracking-tight text-balance md:text-6xl">
                Where art, technology and the night sky <span className="italic text-moon">converge.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-8 text-lg leading-relaxed text-mist">
                Zubuyer is constantly finding new ways to converge his love of art, technology and photography by
                pushing the boundaries of what&apos;s possible. His work has garnered attention from the likes of
                the European Space Agency, Sony, Adobe and many more — enjoyed by millions around the world and
                inspiring many to follow in his footsteps.
              </p>
              <Link
                href="/about"
                className="group mt-8 inline-flex items-center gap-2 text-moon transition hover:text-moon-soft"
              >
                Read the full story
                <ArrowRight size={16} className="transition group-hover:translate-x-1" />
              </Link>
            </Reveal>
            <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
              {stats.map((s, i) => (
                <Reveal key={s.label} delay={0.05 * i} className="bg-ink p-6">
                  <p className="font-display text-4xl text-star">{s.value}</p>
                  <p className="mt-2 text-sm leading-snug text-mist">{s.label}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SELECTED WORKS */}
      <section className="container-x">
        <SectionHeading
          eyebrow="Astrophotography"
          title={
            <>
              Light that travelled <span className="italic text-moon">millions of years</span> to get here.
            </>
          }
          action={{ href: "/astro", label: "Explore the full gallery" }}
        />
        <div className="grid auto-rows-[16rem] gap-4 md:grid-cols-4 md:auto-rows-[18rem]">
          {selected.map((img, i) => (
            <Reveal key={img.src} delay={0.05 * i} className={`${img.span} h-full`}>
              <Link
                href="/astro"
                className="group relative block h-full overflow-hidden rounded-2xl border border-line bg-panel"
              >
                <Image
                  src={img.src}
                  alt={img.title}
                  fill
                  sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 100vw"}
                  className="object-cover transition duration-1000 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-[11px] uppercase tracking-widest text-moon">{img.category}</p>
                  <p className="mt-1 font-display text-2xl leading-tight">{img.title}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SHOP */}
      <section className="container-x pt-32 md:pt-44">
        <SectionHeading
          eyebrow="Limited edition prints"
          title={
            <>
              Bring the cosmos <span className="italic text-moon">home.</span>
            </>
          }
          intro="Signed posters and fine-art prints of the moon, eclipses and deep-sky wonders — each captured by Zubuyer himself."
          action={{ href: "/shop", label: "Visit the shop" }}
        />
        <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {products.slice(0, 3).map((p, i) => (
            <Reveal key={p.slug} delay={0.08 * i}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ART STRIP */}
      <section className="relative mt-32 overflow-hidden border-y border-line bg-night py-24 md:mt-44 md:py-32">
        <div className="container-x grid items-center gap-14 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <Eyebrow>Digital art &amp; animation</Eyebrow>
            <h2 className="mt-6 font-display text-4xl leading-[1.05] tracking-tight md:text-6xl">
              Two decades of <span className="italic text-moon">imagined worlds.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-mist">
              Before telescopes there were pixels. Zubuyer has worked professionally as a digital artist and
              animator for the last twenty years.
            </p>
            <Link
              href="/art"
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm transition hover:border-moon hover:text-moon"
            >
              See the artwork <ArrowUpRight size={16} />
            </Link>
          </Reveal>
          <div className="grid grid-cols-3 gap-3">
            {[art[0], art[2], art[7], art[1], art[9], art[4]].map((src, i) => (
              <Reveal key={src} delay={0.05 * i} className={i % 2 ? "translate-y-8" : ""}>
                <div className="relative aspect-[3/4] overflow-hidden rounded-xl">
                  <Image src={src} alt="" fill sizes="20vw" className="object-cover" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* VIDEOS */}
      <section className="container-x pt-32 md:pt-44">
        <SectionHeading
          eyebrow="On YouTube"
          title={
            <>
              Bringing the beauty of our cosmos <span className="italic text-moon">a bit closer to you.</span>
            </>
          }
          action={{ href: site.youtube, label: "Subscribe on YouTube" }}
        />
        <div className="grid gap-6 md:grid-cols-3">
          {videos.map((v, i) => (
            <Reveal key={v.id} delay={0.08 * i}>
              <YouTube id={v.id} title={v.title} />
              <p className="mt-4 font-display text-xl leading-snug">{v.title}</p>
              <p className="mt-1 text-sm text-mist">{v.titleBn}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* JOURNAL */}
      <section className="container-x pt-32 md:pt-44">
        <SectionHeading
          eyebrow="Journal"
          title="Notes from the observatory."
          action={{ href: "/blog", label: "All posts" }}
        />
        <div className="divide-y divide-line border-y border-line">
          {posts.slice(0, 3).map((p, i) => (
            <Reveal key={p.slug} delay={0.05 * i}>
              <Link
                href={`/blog/${p.slug}`}
                className="group grid items-center gap-6 py-8 md:grid-cols-[10rem_1fr_auto] md:gap-10"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-panel">
                  {p.cover && (
                    <Image
                      src={p.cover}
                      alt=""
                      fill
                      sizes="160px"
                      className="object-cover transition duration-700 group-hover:scale-110"
                    />
                  )}
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-mist">{formatDate(p.date)}</p>
                  <h3 className="mt-2 font-display text-3xl leading-tight transition group-hover:text-moon">
                    {p.title}
                  </h3>
                </div>
                <ArrowUpRight className="hidden text-mist transition group-hover:rotate-45 group-hover:text-moon md:block" />
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-x pt-32 md:pt-44">
        <Reveal>
          <div className="grain relative overflow-hidden rounded-[2rem] border border-line">
            <Image
              src="/images/astro/NorthAmericaNebula_5h25m_17OCT2022_V13.jpg"
              alt=""
              fill
              sizes="100vw"
              className="object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-transparent" />
            <div className="relative max-w-2xl p-10 md:p-16">
              <h2 className="font-display text-4xl leading-tight md:text-6xl">
                Want to get <span className="italic text-moon">in touch?</span>
              </h2>
              <p className="mt-5 text-lg text-star/75">
                Collaborations, features, prints or just a question about the night sky — feel free to send a
                message and I&apos;ll get back to you as soon as I can.
              </p>
              <Link
                href="/contact"
                className="group mt-8 inline-flex items-center gap-2 rounded-full bg-star px-6 py-3.5 text-sm font-medium text-ink transition hover:bg-moon"
              >
                Send a message
                <ArrowRight size={16} className="transition group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
