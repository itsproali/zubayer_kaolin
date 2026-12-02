import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { icons } from "@/components/social-icons";
import { PageHero } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { site, socials } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Zubuyer Kaolin for collaborations, features and print enquiries.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Want to get <span className="italic text-moon">in touch?</span>
          </>
        }
        intro="Feel free to send me a message and I’ll get back to you as soon as I can."
      />
      <section className="container-x">
        <div className="grid gap-16 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <ContactForm />
          </Reveal>
          <Reveal delay={0.1} className="space-y-10">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-mist">Elsewhere</p>
              <ul className="mt-5 divide-y divide-line border-y border-line">
                {socials.map((s) => {
                  const Icon = icons[s.name];
                  return (
                    <li key={s.name}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between py-4 transition hover:text-moon"
                      >
                        <span className="flex items-center gap-3">
                          <Icon /> {s.name}
                        </span>
                        <span className="text-sm text-mist group-hover:text-moon">
                          {s.href.replace(/^https?:\/\/(www\.)?/, "")}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="rounded-3xl border border-line bg-panel p-7">
              <p className="font-display text-2xl">Press &amp; features</p>
              <p className="mt-2 text-sm text-mist">Photos, bio and credits are available in the media kit.</p>
              <a
                href={site.mediaKit}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-block text-sm text-moon hover:text-moon-soft"
              >
                Download media kit →
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
