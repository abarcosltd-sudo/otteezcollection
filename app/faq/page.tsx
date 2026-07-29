import { PageHeader } from '@/components/ui/PageHeader';
import { Accordion } from '@/components/shared/Accordion';
import { ButtonLink } from '@/components/ui/Button';
import { FAQS } from '@/lib/data';

export const metadata = {
  title: 'FAQs',
  description: 'Answers on delivery, returns, payment methods and sizing at Otteez Collections.',
};

export default function FaqPage() {
  return (
    <>
      <PageHeader
        eyebrow="Help centre"
        title="Frequently asked questions"
        description="Everything customers ask us most, in one place. Still stuck? We're a message away."
        crumbs={[{ label: 'FAQs' }]}
      />

      <div className="shell py-12 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <Accordion items={FAQS} />
          </div>

          <aside className="lg:col-span-4">
            <div className="rounded-panel bg-surface p-8 shadow-card lg:sticky lg:top-28">
              <h2 className="font-display text-title text-ink-900">Still have a question?</h2>
              <p className="mt-3 leading-relaxed text-ink-600">
                Our team replies within one business day — faster on WhatsApp during opening hours.
              </p>
              <ButtonLink href="/contact" fullWidth className="mt-7">
                Contact us
              </ButtonLink>
              <ButtonLink href="/policies" variant="outline" fullWidth className="mt-3">
                Read our policies
              </ButtonLink>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
