"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import Lightbox from "yet-another-react-lightbox";
import Captions from "yet-another-react-lightbox/plugins/captions";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/captions.css";
import { motion } from "motion/react";
import { ZoomIn } from "lucide-react";

export type GalleryItem = {
  src: string;
  width: number;
  height: number;
  title?: string;
  meta?: string;
  category?: string;
};

export function LightboxGallery({
  items,
  filterable = false,
  variant = "masonry",
}: {
  items: GalleryItem[];
  filterable?: boolean;
  variant?: "masonry" | "grid";
}) {
  const [index, setIndex] = useState(-1);
  const [filter, setFilter] = useState("All");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(items.map((i) => i.category).filter(Boolean) as string[]))],
    [items],
  );
  const visible = filter === "All" ? items : items.filter((i) => i.category === filter);

  return (
    <>
      {filterable && categories.length > 2 && (
        <div className="mb-10 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setFilter(c)}
              className={`relative rounded-full border px-4 py-2 text-sm transition ${
                filter === c
                  ? "border-moon/60 text-ink"
                  : "border-line text-mist hover:border-white/25 hover:text-star"
              }`}
            >
              {filter === c && (
                <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-moon" />
              )}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>
      )}

      <motion.div
        layout
        className={
          variant === "masonry"
            ? "columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4"
            : "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        }
      >
        {visible.map((item, i) => (
          <motion.button
            layout
            key={item.src}
            type="button"
            onClick={() => setIndex(i)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
            className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl bg-panel text-left"
            aria-label={`Open ${item.title ?? "image"}`}
          >
            <Image
              src={item.src}
              alt={item.title ?? ""}
              width={item.width}
              height={item.height}
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className={`w-full transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
                variant === "grid" ? "aspect-square object-cover" : "h-auto"
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-black/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            {item.title && (
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 opacity-0 transition-all duration-500 group-hover:opacity-100">
                <div>
                  <p className="font-display text-2xl leading-tight">{item.title}</p>
                  {item.meta && <p className="mt-1 text-xs uppercase tracking-widest text-mist">{item.meta}</p>}
                </div>
                <ZoomIn size={18} className="shrink-0 text-moon" />
              </div>
            )}
          </motion.button>
        ))}
      </motion.div>

      <Lightbox
        open={index >= 0}
        index={index}
        close={() => setIndex(-1)}
        plugins={[Captions, Zoom]}
        slides={visible.map((i) => ({
          src: i.src,
          width: i.width,
          height: i.height,
          title: i.title,
          description: i.meta,
        }))}
        styles={{ container: { backgroundColor: "rgba(4,5,8,0.96)" } }}
        zoom={{ maxZoomPixelRatio: 3 }}
      />
    </>
  );
}
