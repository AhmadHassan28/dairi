import Link from "next/link";
import { UserRound } from "lucide-react";
import CartDrawer from "@/components/cart/CartDrawer";
import CitySelector from "./CitySelector";
import SearchBar from "./SearchBar";
import CategoryNav from "./CategoryNav";
import MobileMenu from "./MobileMenu";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 shadow-sm">
      <div className="bg-pail-blue text-white">
        <div className="mx-auto grid min-h-[4.5rem] max-w-7xl grid-cols-[max-content_minmax(0,1fr)_max-content] items-center gap-2 px-3 sm:gap-6 sm:px-4">
          <CitySelector />
          <Link href="/" className="justify-self-center shrink-0 px-3 font-display text-[1.9rem] font-semibold tracking-tight text-white sm:text-3xl">dairi<span className="text-honey-gold">•</span></Link>
          <div className="flex min-w-0 items-center justify-end gap-1 sm:gap-2">
            <SearchBar />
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
