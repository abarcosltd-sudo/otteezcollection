import Link from 'next/link';

export function HeroBanner({
  eyebrow,
  title,
  cta,
  href = '/catalogue',
}: {
  eyebrow: string;
  title: string;
  cta: string;
  href?: string;
}) {
  return (
    <div className="relative mx-4 h-[170px] overflow-hidden rounded-[28px] bg-[repeating-linear-gradient(45deg,#f0dcc0,#f0dcc0_10px,#e8cda6_10px,#e8cda6_20px)] saturate-[.75] brightness-[1.05]">
      <span className="absolute left-3.5 top-3 rounded-pill bg-surface px-2.5 py-1 text-[9.5px] font-semibold text-terracotta">
        {eyebrow}
      </span>
      <div className="absolute bottom-3.5 left-3.5">
        <div className="mb-2 font-display text-[22px]">{title}</div>
        <Link
          href={href}
          className="inline-flex rounded-pill bg-terracotta px-[18px] py-2.5 text-[11px] font-semibold text-surface"
        >
          {cta}
        </Link>
      </div>
    </div>
  );
}
