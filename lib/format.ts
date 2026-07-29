export function formatNaira(amount: number): string {
  return `\u20a6${amount.toLocaleString('en-NG')}`;
}

export function formatStars(rating: number): string {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  return '\u2605'.repeat(full) + (half ? '\u00bd' : '');
}
