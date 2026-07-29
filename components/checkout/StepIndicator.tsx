import { cn } from '@/lib/utils';

export function StepIndicator({ steps, currentStep }: { steps: string[]; currentStep: number }) {
  return (
    <div className="flex gap-1.5 px-[18px] pb-1.5 pt-3.5">
      {steps.map((label, i) => (
        <div
          key={label}
          aria-current={i === currentStep ? 'step' : undefined}
          className={cn(
            'flex-1 border-b-[3px] pb-2 text-center text-[9.5px] font-semibold uppercase tracking-wide',
            i <= currentStep ? 'border-terracotta' : 'border-line',
            i === currentStep ? 'text-ink' : 'text-ink/50'
          )}
        >
          {label}
        </div>
      ))}
    </div>
  );
}
