import Image from "next/image";
import Link from "next/link";
import { type Product, splitProductName } from "@/lib/content";

export function ProductCard({ product, priority }: { product: Product; priority?: boolean }) {
  const { title, edition } = splitProductName(product.name);
  return (
    <Link href={`/shop/${product.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-panel">
        <Image
          src={product.images[0]}
          alt={title}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-700 ease-out group-hover:scale-105"
        />
        {product.images[1] && (
          <Image
            src={product.images[1]}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover opacity-0 transition duration-700 group-hover:opacity-100"
          />
        )}
        <span className="absolute left-4 top-4 rounded-full bg-ink/70 px-3 py-1 text-[11px] uppercase tracking-widest text-star/90 backdrop-blur">
          {product.category}
        </span>
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-2xl leading-tight transition group-hover:text-moon">{title}</h3>
          {edition && <p className="mt-1 text-xs uppercase tracking-widest text-mist">{edition}</p>}
        </div>
        <p className="shrink-0 pt-1 text-sm text-star/80">from ৳{product.price.toLocaleString("en-US")}</p>
      </div>
    </Link>
  );
}
