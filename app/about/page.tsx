import { Compass, Heart, Target } from 'lucide-react';
import { ABOUT, HERO_STATS } from '@/lib/data';
import { PageHeader } from '@/components/ui/PageHeader';
import { EditorialImage } from '@/components/product/ProductImage';
import { ButtonLink } from '@/components/ui/Button';

export const metadata = {
  title: 'About Otteez',
  description:
    'A modern Nigerian fashion and lifestyle brand built around style, comfort, affordability and elegance.',
};

const PILLARS = [
  { title: 'Mission', body: ABOUT.mission, icon: Target },
  { title: 'Vision', body: ABOUT.vision, icon: Compass },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our story"
        title="Affordable luxury, made in Nigeria"
        description={ABOUT.story}
        crumbs={[{ label: 'About' }]}
      />

      <section className="shell py-14 lg:py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          <EditorialImage
            seed="about-hero-a"
            tone="#c67139"
            className="aspect-[4/3] rounded-panel shadow-card lg:col-span-2 lg:aspect-[2/1]"
          />
          <EditorialImage
            seed="about-hero-b"
            tone="#7a8a5e"
            className="aspect-[4/3] rounded-panel shadow-card lg:aspect-auto"
          />
        </div>

        <dl className="mt-14 grid gap-8 border-y border-line py-12 sm:grid-cols-3">
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block font-display text-4xl text-terracotta-600">{stat.value}</span>
                <span className="mt-2 block text-ink-600">{stat.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="shell pb-14 lg:pb-20">
        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {PILLARS.map(({ title, body, icon: Icon }) => (
            <div key={title} className="rounded-panel bg-surface p-8 shadow-card lg:p-10">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-terracotta-50 text-terracotta-600">
                <Icon size={22} strokeWidth={1.9} />
              </span>
              <h2 className="mt-6 font-display text-title text-ink-900">{title}</h2>
              <p className="mt-4 leading-relaxed text-ink-600">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="shell pb-20 lg:pb-28">
        <div className="rounded-panel bg-invert px-8 py-14 text-invert-fg lg:px-14 lg:py-16">
          <div className="flex items-center gap-3">
            <Heart size={20} strokeWidth={1.9} className="text-invert-accent" />
            <h2 className="eyebrow text-invert-fg/50">What we stand for</h2>
          </div>

          <ul className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {ABOUT.values.map((value, i) => (
              <li key={value} className="flex items-baseline gap-4 border-t border-invert-fg/10 pt-5">
                <span className="font-display text-2xl text-invert-accent">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-lg text-invert-fg/85">{value}</span>
              </li>
            ))}
          </ul>

          <div className="mt-12 flex flex-wrap gap-3">
            <ButtonLink href="/catalogue" size="lg" variant="accent">
              Shop the collection
            </ButtonLink>
            <ButtonLink
              href="/contact"
              size="lg"
              variant="ghost"
              className="text-invert-fg hover:bg-invert-fg/10"
            >
              Get in touch
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
