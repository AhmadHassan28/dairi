import Link from "next/link";
import { categoryLinks } from "@/config/navigation";

export default function CategoryNav() {
  return (
    <nav aria-label="Product categories" className="overflow-x-auto border-b border-pail-blue-deep bg-pail-blue text-white">
      <div className="mx-auto flex min-w-max max-w-7xl items-center gap-1 px-4 py-1 sm:justify-center">
        <Link href="/search" className="min-h-11 shrink-0 rounded-full px-4 py-2 text-base font-semibold text-honey-gold hover:bg-pail-blue-deep">Shop all</Link>
        {categoryLinks.map((link) => (
          <Link key={link.href} href={link.href} className="min-h-11 shrink-0 rounded-full px-4 py-2 text-base font-semibold text-white hover:bg-pail-blue-deep hover:text-honey-gold">{link.label}</Link>
        ))}
      </div>
    </nav>
  );
}
