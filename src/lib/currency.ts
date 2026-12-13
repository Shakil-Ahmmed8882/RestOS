export function formatBDT(
  amount: number | null | undefined,
  fractionDigits: 0 | 2 = 2,
) {
  const value = Number(amount ?? 0);
  return `৳${new Intl.NumberFormat("en-BD", {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(value)}`;
}
