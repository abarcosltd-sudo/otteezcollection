import Link from 'next/link';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'accent' | 'outline' | 'ghost' | 'quiet';
type Size = 'sm' | 'md' | 'lg';

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-pill font-semibold transition-all duration-200 ease-smooth disabled:pointer-events-none disabled:opacity-40 active:scale-[0.98]';

const VARIANTS: Record<Variant, string> = {
  primary: 'bg-ink-900 text-surface hover:bg-ink-800 shadow-card hover:shadow-lift',
  accent: 'bg-terracotta-500 text-invert-fg hover:bg-terracotta-600 shadow-card hover:shadow-lift',
  outline: 'border border-ink-900/25 text-ink-900 hover:border-ink-900 hover:bg-ink-900/[0.04]',
  ghost: 'text-ink-800 hover:bg-ink-900/[0.06]',
  quiet: 'bg-surface text-ink-900 shadow-card hover:shadow-lift',
};

const SIZES: Record<Size, string> = {
  sm: 'h-9 px-4 text-sm',
  md: 'h-11 px-6 text-[0.9375rem]',
  lg: 'h-[3.25rem] px-8 text-base',
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  fullWidth?: boolean;
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  fullWidth,
  ...props
}: CommonProps & ComponentPropsWithoutRef<'button'>) {
  return (
    <button
      className={cn(BASE, VARIANTS[variant], SIZES[size], fullWidth && 'w-full', className)}
      {...props}
    >
      {children}
    </button>
  );
}

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className,
  children,
  fullWidth,
  href,
  ...props
}: CommonProps & { href: string } & Omit<ComponentPropsWithoutRef<typeof Link>, 'href' | 'className' | 'children'>) {
  return (
    <Link
      href={href}
      className={cn(BASE, VARIANTS[variant], SIZES[size], fullWidth && 'w-full', className)}
      {...props}
    >
      {children}
    </Link>
  );
}
