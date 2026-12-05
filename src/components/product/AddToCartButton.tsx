import Button from "@/components/ui/Button";

type AddToCartButtonProps = { disabled?: boolean; label?: string };

export default function AddToCartButton({ disabled = false, label = "Add to cart" }: AddToCartButtonProps) {
  return <Button type="button" disabled={disabled} className="w-full rounded-xl">{label}</Button>;
}
