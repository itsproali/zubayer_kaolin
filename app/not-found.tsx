import Link from "next/link";

export default function NotFound() {
  return (
    <section className="relative grid min-h-[80vh] place-items-center overflow-hidden">
      <div className="starfield absolute inset-0 animate-twinkle" />
      <div className="container-x relative text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-moon">404 · Lost in space</p>
        <h1 className="mt-6 font-display text-6xl md:text-8xl">
          This page drifted <span className="italic text-moon">out of orbit.</span>
        </h1>
        <Link
          href="/"
          className="mt-10 inline-flex rounded-full bg-star px-6 py-3.5 text-sm font-medium text-ink transition hover:bg-moon"
        >
          Return home
        </Link>
      </div>
    </section>
  );
}
