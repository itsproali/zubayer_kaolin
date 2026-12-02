"use client";

import { useEffect, useRef, useState } from "react";
import { Maximize2, Minus, Plus, RotateCcw } from "lucide-react";

/** OpenSeadragon viewer for the gigapixel moon mosaics. `src` is the original DZI URL. */
export function DeepZoom({ src }: { src: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  // Served same-origin through the /deepzoom rewrite in next.config.ts
  const tileSource = src.replace(/^https?:\/\/zubuyerkaolin\.com\/wp-content\/uploads\/deepzoom/, "/deepzoom");

  useEffect(() => {
    let viewer: import("openseadragon").Viewer | undefined;
    let cancelled = false;
    import("openseadragon").then(({ default: OSD }) => {
      if (cancelled || !ref.current) return;
      viewer = OSD({
        element: ref.current,
        tileSources: tileSource,
        showNavigationControl: true,
        zoomInButton: "dz-in",
        zoomOutButton: "dz-out",
        homeButton: "dz-home",
        fullPageButton: "dz-full",
        showNavigator: true,
        navigatorPosition: "BOTTOM_RIGHT",
        animationTime: 0.8,
        gestureSettingsMouse: { clickToZoom: false },
      });
      viewer.addOnceHandler("open", () => setReady(true));
    });
    return () => {
      cancelled = true;
      viewer?.destroy();
    };
  }, [tileSource]);

  const btn =
    "grid size-10 place-items-center rounded-full border border-white/10 bg-ink/70 text-star backdrop-blur transition hover:border-moon hover:text-moon";

  return (
    <div className="not-prose relative my-10 overflow-hidden rounded-3xl border border-line bg-black">
      <div ref={ref} className="h-[70vh] min-h-[420px] w-full" />
      {!ready && (
        <div className="absolute inset-0 grid place-items-center text-sm text-mist">
          <span className="animate-pulse">Loading deep-zoom mosaic…</span>
        </div>
      )}
      <div className="absolute left-4 top-4 flex gap-2">
        <button id="dz-in" type="button" className={btn} aria-label="Zoom in">
          <Plus size={16} />
        </button>
        <button id="dz-out" type="button" className={btn} aria-label="Zoom out">
          <Minus size={16} />
        </button>
        <button id="dz-home" type="button" className={btn} aria-label="Reset view">
          <RotateCcw size={16} />
        </button>
        <button id="dz-full" type="button" className={btn} aria-label="Full screen">
          <Maximize2 size={16} />
        </button>
      </div>
      <p className="pointer-events-none absolute bottom-4 left-4 rounded-full bg-ink/70 px-3 py-1.5 text-xs text-mist backdrop-blur">
        Scroll or pinch to zoom · drag to explore
      </p>
    </div>
  );
}
