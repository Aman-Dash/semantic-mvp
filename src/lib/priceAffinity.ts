export function computePriceAffinity(
  cartTotal: number,
  userAvgSpend: number
): number {
  if (userAvgSpend === 0) return 1;

  const ratio = cartTotal / userAvgSpend;

  if (ratio < 0.8) return 0.5;
  if (ratio > 1.2) return 1.5;

  return 1.0;
}