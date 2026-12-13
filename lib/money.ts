/**
 * The single boundary between storage units (kobo) and display units (naira).
 *
 * Rule: arithmetic happens in kobo, display happens in naira, and the
 * conversion occurs exactly once — here. Never add two naira figures and
 * convert back; rounding error compounds and totals stop reconciling with
 * what the customer was charged.
 */

export const KOBO_PER_NAIRA = 100;

export function koboToNaira(kobo: number): number {
  return kobo / KOBO_PER_NAIRA;
}

export function nairaToKobo(naira: number): number {
  return Math.round(naira * KOBO_PER_NAIRA);
}

/** Formats a kobo amount for display, e.g. 4800000 → "₦48,000". */
export function formatKobo(kobo: number): string {
  const naira = koboToNaira(kobo);
  const hasFraction = kobo % KOBO_PER_NAIRA !== 0;

  return `₦${naira.toLocaleString('en-NG', {
    minimumFractionDigits: hasFraction ? 2 : 0,
    maximumFractionDigits: 2,
  })}`;
}
