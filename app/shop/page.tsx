import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { Reveal } from "@/components/reveal";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/content";

export const metadata: Metadata = {
  title: "Shop",
  description: "Signed, limited edition posters, fine-art prints and space T-shirts by astrophotographer Zubuyer Kaolin.",
};

export default function ShopPage() {
  const groups = Array.from(new Set(products.map((p) => p.category)));
  return (
    <>
      <PageHero
        eyebrow="Shop"
        title={
          <>
            Limited edition prints, <span className="italic text-moon">signed by hand.</span>
          </>
        }
        intro="Every poster is printed from an image captured by Zubuyer — many with telescopes he built himself. Editions are limited and ship within Bangladesh."
      />
      <div className="container-x space-y-24">
        {groups.map((g) => (
          <section key={g}>
            <Reveal className="mb-10 flex items-baseline justify-between border-t border-line pt-8">
              <h2 className="font-display text-4xl">{g}</h2>
              <p className="text-sm text-mist">{products.filter((p) => p.category === g).length} items</p>
            </Reveal>
            <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {products
                .filter((p) => p.category === g)
                .map((p, i) => (
                  <Reveal key={p.slug} delay={(i % 3) * 0.06}>
                    <ProductCard product={p} priority={i < 3} />
                  </Reveal>
                ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
