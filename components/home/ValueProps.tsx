import { RotateCcw, Sparkles, Truck, Wallet } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { VALUE_PROPS } from '@/lib/data';

const ICONS: Record<string, LucideIcon> = {
  truck: Truck,
  rotate: RotateCcw,
  wallet: Wallet,
  sparkles: Sparkles,
};

export function ValueProps() {
  return (
    <section className="border-y border-line bg-surface">
      <div className="shell grid gap-x-8 gap-y-10 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:py-16">
        {VALUE_PROPS.map((prop) => {
          const Icon = ICONS[prop.icon] ?? Sparkles;
          return (
            <div key={prop.title} className="flex gap-4">
              <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-terracotta-50 text-terracotta-600">
                <Icon size={20} strokeWidth={1.9} />
              </span>
              <div>
                <h3 className="font-semibold text-ink-900">{prop.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{prop.body}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
