import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LightboxGallery } from "@/components/lightbox-gallery";
import { PageHero } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { art, size } from "@/lib/content";

export const metadata: Metadata = {
  title: "Digital Art & Animation",
  description: "Two decades of digital art, 3D and animation work by Zubuyer Kaolin.",
};

export default function ArtPage() {
  return (
    <>
      <PageHero
        eyebrow="Digital art & animation"
        title={
          <>
            Two decades of <span className="italic text-moon">pixels, clay and light.</span>
          </>
        }
        intro="I’ve been working professionally as a digital artist and animator for the last two decades. Here is some of my work."
      />
      <section className="container-x">
        <LightboxGallery items={art.map((src) => ({ src, ...size(src) }))} />
      </section>
      <section className="container-x pt-24">
        <Reveal className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-line bg-panel p-8 md:flex-row md:items-center md:p-12">
          <div>
            <p className="font-display text-3xl md:text-4xl">Have a project to collaborate on?</p>
            <p className="mt-2 text-mist">Drop me a message and I&apos;ll get back to you as soon as I can.</p>
          </div>
          <Link
            href="/contact"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-star px-6 py-3.5 text-sm font-medium text-ink transition hover:bg-moon"
          >
            Get in touch <ArrowRight size={16} className="transition group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
