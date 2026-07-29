import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export function StepIndicator({ steps, currentStep }: { steps: string[]; currentStep: number }) {
  return (
    <ol className="flex items-center gap-3 sm:gap-4">
      {steps.map((label, i) => {
        const done = i < currentStep;
        const active = i === currentStep;

        return (
          <li key={label} className="flex flex-1 items-center gap-3 sm:gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <span
                aria-hidden
                className={cn(
                  'flex h-8 w-8 flex-none items-center justify-center rounded-full text-sm font-bold transition-colors',
                  done && 'bg-sage-500 text-invert-fg',
                  active && 'bg-ink-900 text-surface',
                  !done && !active && 'bg-ink-100 text-ink-400'
                )}
              >
                {done ? <Check size={15} strokeWidth={3} /> : i + 1}
              </span>
              <span
                aria-current={active ? 'step' : undefined}
                className={cn(
                  'truncate text-sm font-semibold',
                  active ? 'text-ink-900' : done ? 'text-sage-700' : 'text-ink-400'
                )}
              >
                {label}
              </span>
            </div>

            {i < steps.length - 1 && (
              <span
                aria-hidden
                className={cn(
                  'hidden h-px flex-1 sm:block',
                  done ? 'bg-sage-400' : 'bg-line-strong'
                )}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
