'use client';

/**
 * Next.js remounts `template.tsx` on every navigation (unlike `layout.tsx`),
 * so this is the enter animation for each route — no router hooks, no
 * transition library. `prefers-reduced-motion` neutralises it globally via
 * the reduced-motion block in globals.css.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="animate-fade-up [animation-duration:400ms]">{children}</div>;
}
