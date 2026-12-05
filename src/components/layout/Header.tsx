import Link from "next/link";
import { UserRound } from "lucide-react";
import CartDrawer from "@/components/cart/CartDrawer";
import CitySelector from "./CitySelector";
import SearchBar from "./SearchBar";
import CategoryNav from "./CategoryNav";
import MobileMenu from "./MobileMenu";

export default function Header() {
  return (
    <header className="sticky top-0 z-20 shadow-sm">
      <div className="bg-pail-blue text-white">
        <div className="mx-auto flex min-h-16 max-w-7xl items-center gap-3 px-4">
          <CitySelector />
          <Link href="/" className="mx-auto shrink-0 font-display text-2xl font-semibold tracking-tight text-white sm:absolute sm:start-1/2 sm:-translate-x-1/2">Dairi</Link>
          <SearchBar />
          <div className="ms-auto flex items-center gap-1">
            <Link href="/account" aria-label="Account" className="hidden min-h-11 min-w-11 items-center justify-center rounded-full hover:bg-pail-blue-deep sm:flex"><UserRound aria-hidden="true" className="size-5" /></Link>
            <CartDrawer />
            <MobileMenuTrigger />
          </div>
        </div>
      </div>
      <CategoryNav />
    </header>
  );
}

function MobileMenuTrigger() {
  return <MobileMenu />;
}
