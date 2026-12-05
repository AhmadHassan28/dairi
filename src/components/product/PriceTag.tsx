import { formatPKR } from "@/lib/format";

export default function PriceTag({ amountRupees }: { amountRupees: number }) {
  return <p className="font-display text-xl font-semibold text-pail-blue">{formatPKR(amountRupees)}</p>;
}
