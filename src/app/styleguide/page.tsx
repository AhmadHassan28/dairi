import Accordion from "@/components/ui/Accordion";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Chip from "@/components/ui/Chip";
import Dialog from "@/components/ui/Dialog";
import Input from "@/components/ui/Input";
import Ribbon from "@/components/ui/Ribbon";
import Select from "@/components/ui/Select";
import Sheet from "@/components/ui/Sheet";
import Skeleton from "@/components/ui/Skeleton";
import Spinner from "@/components/ui/Spinner";
import Toast from "@/components/ui/Toast";

const tokens = [
  ["Pail Blue", "bg-pail-blue", "8.48:1 white", "1.82:1 ink"],
  ["Pail Blue Deep", "bg-pail-blue-deep", "12.48:1 white", "1.24:1 ink"],
  ["Honey Gold", "bg-honey-gold", "1.82:1 white", "8.06:1 ink"],
  ["Ghee Amber", "bg-ghee-amber", "6.72:1 white", "2.17:1 ink"],
  ["Vanilla Cream", "bg-vanilla-cream", "1.11:1 white", "17.13:1 ink"],
  ["Canvas", "bg-canvas", "1.06:1 white", "16.76:1 ink"],
  ["Surface", "bg-surface", "1:1 white", "16.67:1 ink"],
  ["Ink", "bg-ink", "16.67:1 white", "1:1 ink"],
  ["Ink Muted", "bg-ink-muted", "6.26:1 white", "2.66:1 ink"],
  ["Meadow Green", "bg-meadow-green", "5.01:1 white", "3.33:1 ink"],
  ["Butter Tint", "bg-butter-tint", "1.18:1 white", "14.14:1 ink"],
  ["Danger", "bg-danger", "6.08:1 white", "2.74:1 ink"],
] as const;

export default function StyleguidePage() {
  return (
    <main className="mx-auto w-full max-w-6xl space-y-12 px-4 py-10 sm:px-8">
      <header className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ghee-amber">Dairi foundation</p>
        <h1 className="font-display text-4xl font-semibold text-ink sm:text-5xl">Design tokens & base UI</h1>
        <p className="max-w-2xl text-ink-muted">A compact reference for the warm, clear, phone-first storefront system.</p>
      </header>

      <section aria-labelledby="tokens-heading" className="space-y-5">
        <h2 id="tokens-heading" className="font-display text-3xl font-semibold">Color tokens</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tokens.map(([name, swatch, whiteRatio, inkRatio]) => (
            <article key={name} className="overflow-hidden rounded-2xl border border-border bg-surface shadow-soft">
              <div className={`h-20 ${swatch}`} />
              <div className="space-y-1 p-4">
                <h3 className="font-semibold">{name}</h3>
                <p className="text-sm text-ink-muted">Against white: {whiteRatio}</p>
                <p className="text-sm text-ink-muted">Against ink: {inkRatio}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="type-heading" className="space-y-4">
        <h2 id="type-heading" className="font-display text-3xl font-semibold">Typography</h2>
        <div className="rounded-2xl border border-border bg-surface p-6 shadow-soft">
          <p className="font-display text-4xl font-semibold">Fresh from the farm</p>
          <p className="mt-3 text-base text-ink-muted">Poppins keeps the interface clean, friendly, and easy to scan.</p>
        </div>
      </section>

      <section aria-labelledby="components-heading" className="space-y-5">
        <h2 id="components-heading" className="font-display text-3xl font-semibold">Components</h2>
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="space-y-4 rounded-2xl border border-border bg-surface p-5 shadow-soft">
            <h3 className="font-semibold">Actions & labels</h3>
            <div className="flex flex-wrap items-center gap-3">
              <Button>Order fresh</Button>
              <Button variant="outline">View details</Button>
              <Button variant="accent">Shop honey</Button>
              <Chip>500g</Chip>
              <Badge> Lahore only </Badge>
              <Badge tone="green">Available in 4 cities</Badge>
              <Ribbon>Fresh today</Ribbon>
            </div>
          </div>
          <div className="space-y-4 rounded-2xl border border-border bg-surface p-5 shadow-soft">
            <h3 className="font-semibold">Fields</h3>
            <Input aria-label="Sample input" placeholder="Your delivery area" />
            <Select aria-label="Sample select" defaultValue="lahore">
              <option value="lahore">Lahore</option>
              <option value="islamabad">Islamabad</option>
              <option value="rawalpindi">Rawalpindi</option>
              <option value="karachi">Karachi</option>
            </Select>
          </div>
          <div className="space-y-4 rounded-2xl border border-border bg-surface p-5 shadow-soft">
            <h3 className="font-semibold">Feedback</h3>
            <div className="flex items-center gap-4"><Spinner /><span className="text-sm text-ink-muted">Loading your basket</span></div>
            <Skeleton className="h-4 w-3/4" />
            <Toast>Shukriya — your changes are saved.</Toast>
          </div>
          <div className="space-y-4 rounded-2xl border border-border bg-surface p-5 shadow-soft">
            <h3 className="font-semibold">Disclosure surfaces</h3>
            <Accordion title="Storage note">Keep fresh dairy chilled between 2–4 C.</Accordion>
            <Sheet title="Cart drawer">Your selected products appear here.</Sheet>
            <Dialog title="Choose your city"><p className="mt-3 text-ink-muted">Delivery availability updates with your city.</p></Dialog>
          </div>
        </div>
      </section>
    </main>
  );
}
