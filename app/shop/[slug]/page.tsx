import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, PenLine, Sparkles, Truck } from "lucide-react";
import { ProductGallery } from "@/components/product-gallery";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { formatPrice, getProduct, products, splitProductName } from "@/lib/content";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/shop/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return { title: splitProductName(p.name).title, description: p.description, openGraph: { images: [p.images[0]] } };
}

export default async function ProductPage({ params }: PageProps<"/shop/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const { title, edition } = splitProductName(product.name);
  const related = products.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <div className="container-x pt-28 md:pt-36">
      <Link href="/shop" className="inline-flex items-center gap-2 text-sm text-mist transition hover:text-star">
        <ArrowLeft size={16} /> Back to shop
      </Link>

      <div className="mt-8 grid gap-12 lg:grid-cols-2 lg:gap-20">
        <ProductGallery images={product.images} alt={title} />

        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-xs uppercase tracking-[0.25em] text-moon">{edition || product.category}</p>
          <h1 className="mt-4 font-display text-5xl leading-[1.02] tracking-tight md:text-6xl">{title}</h1>
          <p className="mt-6 text-2xl text-star">{formatPrice(product)}</p>
          <p className="mt-8 text-lg leading-relaxed text-mist">{product.description}</p>

          <a
            href={product.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-10 inline-flex w-full items-center justify-center gap-2 rounded-full bg-star px-7 py-4 font-medium text-ink transition hover:bg-moon sm:w-auto"
          >
            Choose size &amp; order
            <ArrowUpRight size={18} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <ul className="mt-10 grid gap-4 border-t border-line pt-8 text-sm text-mist">
            <li className="flex items-center gap-3">
              <PenLine size={16} className="text-moon" /> Personally signed by the photographer
            </li>
            <li className="flex items-center gap-3">
              <Sparkles size={16} className="text-moon" /> Limited edition — available for a short time
            </li>
            <li className="flex items-center gap-3">
              <Truck size={16} className="text-moon" /> Ships within Bangladesh · prices in BDT
            </li>
          </ul>
        </Reveal>
      </div>

      <section className="pt-32">
        <h2 className="mb-10 font-display text-4xl">You may also like</h2>
        <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
