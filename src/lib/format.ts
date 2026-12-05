export function formatPKR(amountRupees: number): string {
  if (!Number.isInteger(amountRupees) || amountRupees < 0) {
    throw new Error("PKR amounts must be non-negative integer rupees.");
  }

  return `PKR ${amountRupees.toLocaleString("en-PK")}`;
}

export function formatDate(value: string): string {
  return new Intl.DateTimeFormat("en-PK", { day: "numeric", month: "short", year: "numeric" }).format(new Date(`${value}T00:00:00Z`));
}

export function formatPhone(value: string): string {
  const digits = value.replace(/\D/g, "");
  const local = digits.startsWith("92") ? digits.slice(2) : digits.replace(/^0/, "");
  if (local.length !== 10 || !local.startsWith("3")) return value;
  return `+92 ${local.slice(0, 3)} ${local.slice(3, 6)} ${local.slice(6)}`;
}
