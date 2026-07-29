import { BackBar } from '@/components/navigation/BackBar';
import { Accordion } from '@/components/shared/Accordion';
import { FAQS } from '@/lib/data';

export const metadata = { title: 'FAQs' };

export default function FaqPage() {
  return (
    <div>
      <BackBar title="FAQs" />
      <Accordion items={FAQS} />
    </div>
  );
}
