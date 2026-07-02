import { ArrowRight } from "lucide-react";
import { hero } from "../siteData";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-white pt-40 pb-28 sm:pt-48 sm:pb-36"
    >
      {/* Faint engineering grid backdrop */}
      <div className="absolute inset-0 bg-grid-pattern bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,black,transparent)]" />

      {/* Signature element: a distributed-system node graph, rendered faintly
          behind the copy. It's a visual nod to the mutual-exclusion /
          distributed-systems work called out in the bio — not a stock
          gradient blob. Pure SVG, no images to swap. */}
      <svg
        className="pointer-events-none absolute right-[-6%] top-1/2 hidden -translate-y-1/2 opacity-[0.55] sm:block sm:w-[560px] lg:w-[680px]"
        viewBox="0 0 600 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <g stroke="#CBD5E1" strokeWidth="1.4">
          <line x1="120" y1="90" x2="300" y2="180" />
          <line x1="300" y1="180" x2="480" y2="110" />
          <line x1="300" y1="180" x2="240" y2="340" />
          <line x1="300" y1="180" x2="440" y2="330" />
          <line x1="240" y1="340" x2="120" y2="420" />
          <line x1="240" y1="340" x2="440" y2="330" />
          <line x1="440" y1="330" x2="520" y2="440" />
          <line x1="120" y1="90" x2="240" y2="340" />
        </g>
        <g fill="#0B1120">
          <circle cx="120" cy="90" r="5" />
          <circle cx="480" cy="110" r="5" />
          <circle cx="240" cy="340" r="5" />
          <circle cx="120" cy="420" r="5" />
          <circle cx="440" cy="330" r="5" />
          <circle cx="520" cy="440" r="5" />
        </g>
        {/* The "leader" node — accent color, gently pulsing to suggest an
            active coordinator process. This is the only animated element
            in the hero; everything else stays still and premium-quiet. */}
        <circle cx="300" cy="180" r="7" fill="#2563EB" />
        <circle cx="300" cy="180" r="7" fill="#2563EB" className="animate-blink" />
        <circle cx="300" cy="180" r="16" stroke="#2563EB" strokeWidth="1.5" opacity="0.35" />
      </svg>

      <div className="relative max-w-6xl mx-auto px-6">
        <div className="max-w-3xl animate-fadeUp">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
            </span>
            <span className="font-mono text-xs font-medium text-slate-600">
              {hero.eyebrow}
            </span>
          </div>

          <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]">
            {hero.headline}
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
            {hero.subheadline}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={hero.primaryCta.href}
              className="group inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3.5 text-sm font-semibold text-white shadow-card transition-all hover:bg-accent-dark hover:shadow-card-hover"
            >
              {hero.primaryCta.label}
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </a>
            <a
              href={hero.secondaryCta.href}
              className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-transparent px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink"
            >
              {hero.secondaryCta.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
