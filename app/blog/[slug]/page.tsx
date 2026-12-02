import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { DeepZoom } from "@/components/deep-zoom";
import { formatDate, getPost, posts } from "@/lib/content";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.excerpt,
    openGraph: { type: "article", images: p.cover ? [p.cover] : undefined },
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  // Content is static HTML imported from the original WordPress site at build time.
  const [before, after] = post.content.split("<!--DEEPZOOM-->");

  return (
    <article className="pt-28 md:pt-36">
      <header className="container-x max-w-4xl">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-mist transition hover:text-star">
          <ArrowLeft size={16} /> Journal
        </Link>
        <p className="mt-10 text-xs uppercase tracking-[0.25em] text-moon">{formatDate(post.date)}</p>
        <h1 className="mt-5 font-display text-5xl leading-[1.02] tracking-tight text-balance md:text-7xl">
          {post.title}
        </h1>
      </header>

      {post.cover && !post.deepzoom && (
        <div className="container-x mt-14 max-w-6xl">
          <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] border border-line">
            <Image src={post.cover} alt="" fill priority sizes="(min-width: 1280px) 1150px, 100vw" className="object-cover" />
          </div>
        </div>
      )}

      <div className="container-x max-w-6xl">
        {post.deepzoom && <DeepZoom src={post.deepzoom} />}
      </div>

      <div className="container-x mt-12 max-w-3xl">
        <div
          className="prose prose-lg prose-invert prose-cosmos max-w-none prose-headings:font-display prose-headings:font-normal prose-h2:text-4xl prose-h3:text-3xl prose-a:underline-offset-4"
          dangerouslySetInnerHTML={{ __html: before + (after ?? "") }}
        />
      </div>
    </article>
  );
}
