export function formatNaira(amount: number): string {
  return `\u20a6${amount.toLocaleString('en-NG')}`;
}
