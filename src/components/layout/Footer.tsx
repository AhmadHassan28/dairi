import Link from "next/link";
import { footerLinks } from "@/config/navigation";
import { siteConfig } from "@/config/site";

export default function Footer() {
  const missingLicense = !siteConfig.pfaLicense;

  return (
    <footer className="mt-12 px-4 pb-4">
      <div className="mx-auto max-w-7xl rounded-3xl bg-pail-blue px-6 py-10 text-white sm:px-10">
        <div className="grid gap-8 md:grid-cols-[1.2fr_1fr_1fr]">
          <div className="space-y-3">
            <p className="font-display text-3xl font-semibold">Dairi</p>
            <p className="max-w-sm text-[15px] leading-6 text-white/90">{siteConfig.tagline}</p>
            <p className="text-[15px]">PFA license: {siteConfig.pfaLicense ?? "TODO — verified license number required"}</p>
            {missingLicense && <p className="rounded-xl bg-pail-blue-deep px-3 py-2 text-[15px] font-semibold text-honey-gold">Development warning: PFA license is not configured.</p>}
          </div>
          <div>
            <h2 className="mb-3 font-semibold">Customer care</h2>
            <ul className="space-y-2 text-[15px] leading-6 text-white/90">
              <li>Lahore hub: {siteConfig.phone}</li>
              <li>WhatsApp: {siteConfig.whatsapp}</li>
              <li>Dispatch: {siteConfig.dispatchAddress}</li>
              <li>Timings: TODO — confirm dispatch timings</li>
            </ul>
          </div>
          <div>
            <h2 className="mb-3 font-semibold">Help & policies</h2>
            <ul className="space-y-2 text-[15px] leading-6 text-white">{footerLinks.map((link) => <li key={link.href}><Link href={link.href} className="underline-offset-4 hover:text-honey-gold hover:underline focus-visible:underline">{link.label}</Link></li>)}</ul>
          </div>
        </div>
        <div className="mt-8 border-t border-white/20 pt-5 text-[15px] leading-6 text-white/90">
          <p>Allergen notice: dairy products contain milk. Store products as directed on their batch details.</p>
          <p className="mt-2">Perishable replacement policy: TODO — confirm the claim window and photo requirements.</p>
        </div>
      </div>
    </footer>
  );
}
