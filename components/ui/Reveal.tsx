'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

/**
 * Fades a section in the first time it scrolls into view. Uses
 * IntersectionObserver rather than scroll handlers, disconnects after firing,
 * and starts visible when reduced motion is requested or the API is missing —
 * content must never be able to get stuck invisible.
 */
export function Reveal({
  children,
  delay,
  className,
  as: Tag = 'div',
}: {
  children: React.ReactNode;
  /** 1–4, mapped to the shared stagger steps. */
  delay?: 1 | 2 | 3 | 4;
  className?: string;
  as?: 'div' | 'section';
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!node || reduced || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.05 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as never}
      data-visible={visible}
      className={cn('reveal', delay && `delay-${delay}`, className)}
    >
      {children}
    </Tag>
  );
}
