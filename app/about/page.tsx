import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Award, Download, MapPin, Telescope } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Eyebrow, PageHero } from "@/components/ui";
import { portrait, shootingPhoto } from "@/lib/content";
import { featuredOn, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Amateur astronomer, astrophotographer, digital artist, filmmaker and inventor based in Dhaka, Bangladesh.",
};

const timeline = [
  { k: "Childhood", v: "Fascinated by the stars, science fiction and the dazzling images from the Hubble Space Telescope." },
  { k: "Two decades", v: "A career in 3D animation, digital art and filmmaking — plus programming, robotics and design." },
  { k: "2019", v: "Rekindled his love for astronomy and set out to build his first imaging telescope." },
  { k: "2023", v: "First prize in DarkSky International’s Capture the Dark contest, exhibited at the Shanghai Astronomy Museum." },
  { k: "Today", v: "Galaxies, nebulae and planets — many captured from a rooftop in the heart of Dhaka." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={
          <>
            Chasing the cosmos from <span className="italic text-moon">one of the brightest cities</span> on earth.
          </>
        }
      />

      <section className="container-x">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <div className="relative aspect-[3/4] overflow-hidden rounded-3xl">
              <Image src={portrait} alt="Zubuyer Kaolin" fill priority sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
            </div>
            <div className="mt-6 flex flex-wrap gap-3 text-sm text-mist">
              <span className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2">
                <MapPin size={14} className="text-moon" /> {site.location}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2">
                <Telescope size={14} className="text-moon" /> Builds his own telescopes
              </span>
            </div>
          </Reveal>

          <div className="space-y-7 text-lg leading-relaxed text-star/80 md:text-xl">
            <Reveal>
              <p className="font-display text-3xl leading-snug text-star md:text-4xl">
                Zubuyer Kaolin is an amateur astronomer, astrophotographer, digital artist, filmmaker and inventor
                based in Dhaka, Bangladesh.
              </p>
            </Reveal>
            <Reveal>
              <p>
                He captures the wonders of the universe using telescopes he designs and builds himself. His journey
                into astronomy began as a child, driven by a fascination with the stars, science fiction, and the
                dazzling images captured by the Hubble Space Telescope.
              </p>
            </Reveal>
            <Reveal>
              <p>
                Though Zubuyer didn&apos;t take the conventional academic path, his curiosity and drive led him to
                master a variety of skills — from 3D animation, programming and robotics to telescope design.
                Alongside his career in animation and filmmaking, he rekindled his love for astronomy in 2019,
                setting out to build his first imaging telescope. Since then, he has crafted stunning images of
                galaxies, nebulae and planets — many of which were taken from his rooftop in Dhaka.
              </p>
            </Reveal>
            <Reveal>
              <p>
                His work has reached millions worldwide, earning features from NASA, the European Space Agency,
                Sony and Adobe, to name a few. He won first prize in DarkSky International&apos;s{" "}
                <a
                  href={site.darkSkyAward}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-moon underline decoration-moon/30 underline-offset-4 hover:decoration-moon"
                >
                  Capture the Dark
                </a>{" "}
                photography contest, with his work displayed at the Shanghai Astronomy Museum.
              </p>
            </Reveal>
            <Reveal>
              <p>
                Through his work, Zubuyer hopes to share the awe of the universe and inspire curiosity about the
                night sky. Beyond capturing images, he&apos;s passionate about promoting astronomy in Bangladesh and
                beyond, and dreams of sparking interest in the next generation of stargazers and space enthusiasts.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="container-x pt-32">
        <Reveal>
          <Eyebrow>The journey</Eyebrow>
        </Reveal>
        <ol className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-5">
          {timeline.map((t, i) => (
            <Reveal key={t.k} delay={0.06 * i} className="bg-ink p-7">
              <li>
                <p className="font-display text-3xl text-moon">{t.k}</p>
                <p className="mt-4 text-sm leading-relaxed text-mist">{t.v}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Dark sky */}
      <section className="container-x pt-32">
        <div className="grid items-center gap-12 overflow-hidden rounded-[2rem] border border-line bg-night lg:grid-cols-2">
          <div className="relative aspect-[4/5] lg:aspect-auto lg:h-full lg:min-h-[36rem]">
            <Image src={shootingPhoto} alt="Zubuyer observing under red light on his rooftop" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <Reveal className="p-8 md:p-14">
            <Eyebrow>Protecting the night</Eyebrow>
            <h2 className="mt-6 font-display text-4xl leading-tight md:text-5xl">
              So future generations never lose their <span className="italic text-moon">connection to the stars.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-mist">
              Living in Dhaka, Zubuyer faces the threats of light and air pollution first-hand. He advocates for
              responsible use of artificial lighting — not just for stargazing, but for preserving wildlife and our
              natural environment.
            </p>
            <a
              href={site.darkSkyAward}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-moon/30 bg-moon/5 px-5 py-4 transition hover:border-moon"
            >
              <Award className="text-moon" size={22} />
              <span>
                <span className="block text-sm text-mist">DarkSky International</span>
                <span className="block">1st prize — Capture the Dark 2023</span>
              </span>
            </a>
          </Reveal>
        </div>
      </section>

      {/* Featured + media kit */}
      <section className="container-x pt-32">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <Eyebrow>Featured by</Eyebrow>
            <ul className="mt-8 flex flex-wrap gap-3">
              {featuredOn.map((f) => (
                <li key={f} className="rounded-full border border-line px-5 py-2.5 font-display text-xl text-star/85">
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="rounded-3xl border border-line bg-panel p-8 md:p-10">
            <p className="font-display text-3xl">Press &amp; media</p>
            <p className="mt-3 text-mist">
              Want to feature Zubuyer in your article? Download the media kit with photos, bio and credits.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={site.mediaKit}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-star px-5 py-3 text-sm font-medium text-ink transition hover:bg-moon"
              >
                <Download size={16} /> Media kit
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm transition hover:border-moon hover:text-moon"
              >
                Contact <ArrowUpRight size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
