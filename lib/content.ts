import data from "@/content/data.json";
import dimsJson from "@/content/dims.json";

export type AstroImage = { src: string; title: string; category: string; date: string };
export type Product = {
  slug: string;
  name: string;
  category: string;
  price: number;
  maxPrice: number | null;
  description: string;
  images: string[];
  url: string;
};
export type Post = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  cover: string | null;
  deepzoom: string | null;
  content: string;
};

const dims = dimsJson as Record<string, [number, number]>;

/** Intrinsic size of a local image (falls back to 4:3). */
export function size(src: string) {
  const d = dims[src];
  return d ? { width: d[0], height: d[1] } : { width: 1600, height: 1200 };
}

export const portrait = data.portrait;
export const shootingPhoto = data.shooting;
export const astro: AstroImage[] = data.astro;
export const art: string[] = data.art;
export const products: Product[] = data.products;
export const posts: Post[] = [...data.posts].sort((a, b) => b.date.localeCompare(a.date));

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

/** Strip the "– LIMITED EDITION POSTERS" style suffix for cleaner card titles. */
export function splitProductName(name: string) {
  const [title, ...rest] = name.split(/\s+[–-]\s+/);
  return { title, edition: rest.join(" – ") };
}

const bdt = new Intl.NumberFormat("en-BD", { maximumFractionDigits: 0 });
export function formatPrice(p: Product) {
  const base = `৳${bdt.format(p.price)}`;
  return p.maxPrice && p.maxPrice !== p.price ? `${base} – ৳${bdt.format(p.maxPrice)}` : base;
}

export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
