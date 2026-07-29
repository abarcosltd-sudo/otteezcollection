import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export function PromoBanner({ code, percent, note }: { code: string; percent: number; note: string }) {
  return (
    <section className="shell">
      {/* The sage ramp inverts between themes, so the slab pins a dark green
          in both: sage-700 light / sage-300 dark both resolve to ~#4a543a. */}
      <div className="relative overflow-hidden rounded-panel bg-sage-700 text-invert-fg dark:bg-sage-300">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-16 -top-24 h-80 w-80 rounded-full bg-invert-fg/10"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-28 right-40 h-64 w-64 rounded-full bg-scrim/20"
        />

        <div className="relative grid items-center gap-10 px-8 py-12 lg:grid-cols-12 lg:px-14 lg:py-16">
          <div className="lg:col-span-7">
            <p className="eyebrow text-invert-fg/60">Limited time</p>
            <h2 className="mt-4 font-display text-headline">
              {percent}% off {note}
            </h2>
            <p className="mt-4 max-w-md text-invert-fg/75">
              Apply the code at checkout. Stacks with free Lagos delivery on orders over ₦50,000.
            </p>
          </div>

          <div className="flex flex-col items-start gap-5 lg:col-span-5 lg:items-end">
            <div className="rounded-card border-2 border-dashed border-invert-fg/35 bg-invert-fg/10 px-8 py-5 text-center backdrop-blur-md">
              <p className="eyebrow text-invert-fg/60">Coupon code</p>
              <p className="mt-2 font-display text-3xl tracking-wide text-invert-fg">{code}</p>
            </div>
            <Link
              href="/catalogue?category=Bags"
              className="group inline-flex items-center gap-2 rounded-pill bg-invert-fg px-7 py-3.5 font-semibold text-invert transition-transform duration-200 ease-smooth hover:scale-[1.02]"
            >
              Shop bags
              <ArrowRight
                size={17}
                strokeWidth={2.25}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
