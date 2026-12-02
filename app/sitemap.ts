import type { MetadataRoute } from "next";
import { posts, products } from "@/lib/content";
import { nav, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url },
    ...[...nav, { href: "/contact" }].map((n) => ({ url: `${site.url}${n.href}` })),
    ...products.map((p) => ({ url: `${site.url}/shop/${p.slug}` })),
    ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: p.date })),
  ];
}
