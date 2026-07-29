import { BackBar } from '@/components/navigation/BackBar';
import { ABOUT } from '@/lib/data';

export const metadata = { title: 'About Otteez' };

export default function AboutPage() {
  return (
    <div>
      <BackBar title="About Otteez" />
      <div className="mx-4 mt-3.5 flex h-[130px] items-center justify-center rounded-[20px] bg-[repeating-linear-gradient(45deg,#f0dcc0,#f0dcc0_10px,#e8cda6_10px,#e8cda6_20px)] font-display text-[17px] saturate-[.75] brightness-[1.05]">
        Our Story
      </div>

      <div className="px-[18px]">
        <p className="my-4 text-[12px] leading-relaxed">{ABOUT.story}</p>

        <Section title="Mission" body={ABOUT.mission} />
        <Section title="Vision" body={ABOUT.vision} />

        <p className="pb-1.5 pt-1.5 text-[11px] font-semibold text-muted">Values</p>
        <div className="pb-5">
          {ABOUT.values.map((v) => (
            <span
              key={v}
              className="mb-1 mr-1 inline-block rounded-pill border border-line px-3 py-1.5 text-[10.5px]"
            >
              {v}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Section({ title, body }: { title: string; body: string }) {
  return (
    <div className="mb-1.5">
      <p className="pb-1.5 pt-1.5 text-[11px] font-semibold text-muted">{title}</p>
      <p className="text-[12px] leading-relaxed">{body}</p>
    </div>
  );
}
