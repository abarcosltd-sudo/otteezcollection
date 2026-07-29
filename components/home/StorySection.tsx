import { ABOUT } from '@/lib/data';
import { EditorialImage } from '@/components/product/ProductImage';
import { ButtonLink } from '@/components/ui/Button';

export function StorySection() {
  return (
    <section className="shell">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="relative lg:col-span-6">
          <EditorialImage
            seed="otteez-story"
            tone="#c67139"
            className="aspect-[5/4] rounded-panel shadow-panel lg:aspect-[4/5]"
          />
          <EditorialImage
            seed="otteez-story-inset"
            tone="#7a8a5e"
            className="absolute -bottom-8 -right-4 hidden h-44 w-36 rounded-card shadow-lift lg:block"
          />
        </div>

        <div className="lg:col-span-6">
          <p className="eyebrow text-terracotta-600">Our story</p>
          <h2 className="mt-4 font-display text-headline text-ink-900">
            Affordable luxury, made in Nigeria
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-ink-700">{ABOUT.story}</p>
          <p className="mt-4 leading-relaxed text-ink-600">{ABOUT.mission}</p>

          <ul className="mt-8 flex flex-wrap gap-2">
            {ABOUT.values.slice(0, 4).map((value) => (
              <li
                key={value}
                className="rounded-pill border border-line bg-surface px-4 py-2 text-sm font-medium text-ink-700"
              >
                {value}
              </li>
            ))}
          </ul>

          <ButtonLink href="/about" variant="outline" size="lg" className="mt-9">
            More about Otteez
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
