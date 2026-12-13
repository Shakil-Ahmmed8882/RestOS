export const fmtBDT = (n: number | null | undefined) =>
  new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: 0,
  }).format(Number(n ?? 0));

export const fmtCount = (n: number | null | undefined) =>
  new Intl.NumberFormat("en-BD").format(Number(n ?? 0));

export const fmtShortDate = (iso: string | null | undefined) => {
  if (!iso) return "";
  return iso.slice(5);
};

export const dailyDateRange = (days: number) => {
  const count = Math.max(1, Math.min(365, Math.floor(days) || 30));
  const today = new Date();

  return Array.from({ length: count }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() - (count - index - 1));
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${date.getFullYear()}-${month}-${day}`;
  });
};
