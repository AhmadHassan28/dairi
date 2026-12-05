import { Search } from "lucide-react";

export default function SearchBar() {
  return (
    <form action="/search" className="hidden min-w-0 flex-1 md:flex md:max-w-sm">
      <label className="sr-only" htmlFor="site-search">Search products</label>
      <div className="flex min-h-11 w-full items-center rounded-full bg-white px-4 text-ink">
        <input id="site-search" name="q" placeholder="Search dairy & honey" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-ink-muted" />
        <button type="submit" aria-label="Search" className="rounded-full p-2 text-pail-blue hover:bg-vanilla-cream"><Search aria-hidden="true" className="size-5" /></button>
      </div>
    </form>
  );
}
