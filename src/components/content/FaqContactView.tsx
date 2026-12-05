"use client";

import React, { useMemo, useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  Send,
} from "lucide-react";
import { useStoreUi } from "@/components/layout/StoreUiProvider";
import { siteConfig } from "@/config/site";

interface FaqGroup {
  category: string;
  items: { question: string; answer: string; defaultOpen?: boolean }[];
}

const FAQ_GROUPS: FaqGroup[] = [
  {
    category: "Ordering",
    items: [
      {
        question: "How do I place an order on Dairi?",
        answer:
          "Pick your city in the header, add items to your basket, and check out with Cash on Delivery or Bank transfer / Raast. Guest checkout is supported—no account is required.",
        defaultOpen: true,
      },
      {
        question: "Is there a minimum order value?",
        answer: `No minimum order value; a flat PKR ${siteConfig.deliveryFeeRupees} delivery fee applies per order in all supported cities.`,
      },
    ],
  },
  {
    category: "Delivery",
    items: [
      {
        question: "Which cities do you deliver to?",
        answer:
          "Fresh Cream and Butter deliver chilled in Lahore only. Pure Desi Ghee, Sidr Honey, and Wildflower Honey ship to Lahore, Islamabad, Rawalpindi, and Karachi.",
      },
      {
        question: "What are your Lahore delivery slots?",
        answer:
          "Morning (7:00–10:00 AM) and Evening (5:00–8:00 PM), subject to slot cut-off and capacity.",
      },
    ],
  },
  {
    category: "Payments",
    items: [
      {
        question: "What payment methods do you accept?",
        answer: "Cash on Delivery (default) and Bank transfer / Raast.",
      },
      {
        question: "Where do I send my Bank transfer / Raast receipt?",
        answer:
          "Upload it optionally at checkout or reply with your order number on WhatsApp once verified bank details are published.",
      },
    ],
  },
  {
    category: "Storage",
    items: [
      {
        question: "How should I store Fresh Cream and Butter?",
        answer: "Refrigerate immediately at 2–4°C and keep lids tightly sealed.",
      },
      {
        question: "Do Desi Ghee and Honey need refrigeration?",
        answer:
          "Store in a cool, dry cupboard away from direct sunlight. Do not feed honey to infants under 12 months.",
      },
    ],
  },
  {
    category: "Replacements",
    items: [
      {
        question: "What if my cream or butter arrives warm?",
        answer:
          "[CONFIRM] Message us on WhatsApp within the replacement claim window with a photo of the tub and batch label for a replacement.",
      },
    ],
  },
];

export default function FaqContactView({
  initialSection = "faq",
}: {
  initialSection?: "faq" | "contact";
}) {
  const { setWhatsAppOpen } = useStoreUi();
  const [searchQuery, setSearchQuery] = useState("");
  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const filteredGroups = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return FAQ_GROUPS;
    return FAQ_GROUPS.map((group) => ({
      ...group,
      items: group.items.filter(
        (item) =>
          group.category.toLowerCase().includes(q) ||
          item.question.toLowerCase().includes(q) ||
          item.answer.toLowerCase().includes(q),
      ),
    })).filter((group) => group.items.length > 0);
  }, [searchQuery]);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactPhone.trim() || !contactMessage.trim()) return;
    setContactSubmitted(true);
  };

  return (
    <main
      id="top"
      className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-12 py-8 sm:py-12 flex flex-col gap-10 sm:gap-12"
    >
      {/* FAQ BLOB HEADER + ANCHOR SWITCH */}
      <section className="relative bg-pail-blue text-light-on-primary rounded-xl p-6 sm:p-10 lg:p-12 overflow-hidden flex flex-col gap-6">
        <div
          className="hidden md:block absolute -left-1 top-1/2 -translate-y-1/2 w-5 h-10 bg-canvas-bg rounded-r-full"
          aria-hidden="true"
        />
        <div
          className="hidden md:block absolute -right-1 top-1/2 -translate-y-1/2 w-5 h-10 bg-canvas-bg rounded-l-full"
          aria-hidden="true"
        />

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8">
          <div className="flex flex-col gap-3">
            <span className="font-display text-display-lg-mobile sm:text-display-lg text-honey-gold tabular-nums">
              HELP
            </span>
            <h1 className="font-display text-display-xl-mobile sm:text-display-xl text-light-on-primary">
              FAQs &amp; Contact
            </h1>
            <p className="font-body text-body-md sm:text-body-lg text-vanilla-cream max-w-2xl">
              Quick answers about ordering, cold-chain delivery, storage, and reaching our Lahore
              team.
            </p>
          </div>

          {/* Tab / Anchor Switch */}
          <nav
            aria-label="Section switch"
            className="inline-flex items-center self-start lg:self-auto bg-deep-blue rounded-full p-1.5 gap-1.5 shrink-0"
          >
            <a
              href="#faq-section"
              className={`rounded-full px-6 py-2.5 font-label text-label-lg transition-colors ${
                initialSection === "faq"
                  ? "bg-honey-gold text-ink-dark"
                  : "text-light-on-primary hover:bg-pail-blue"
              }`}
            >
              FAQs
            </a>
            <a
              href="#contact-section"
              className={`rounded-full px-6 py-2.5 font-label text-label-lg transition-colors ${
                initialSection === "contact"
                  ? "bg-honey-gold text-ink-dark"
                  : "text-light-on-primary hover:bg-pail-blue"
              }`}
            >
              Contact
            </a>
          </nav>
        </div>

        {/* Search Field */}
        <div className="relative max-w-xl">
          <Search
            className="size-5 text-ink-muted absolute start-4 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="faq-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Ordering, Delivery, Payments, Storage, Replacements..."
            aria-label="Search FAQs"
            className="w-full rounded-full bg-card-surface text-ink-dark placeholder:text-ink-muted border border-cream-border ps-12 pe-5 py-3.5 font-body text-body-md focus:outline-none focus:ring-2 focus:ring-honey-gold"
          />
        </div>
      </section>

      {/* FAQ SECTION: 5 GROUPED ACCORDIONS */}
      <section id="faq-section" className="flex flex-col gap-6 sm:gap-8">
        {filteredGroups.length === 0 ? (
          <div className="bg-card-surface border border-cream-border rounded-xl p-8 text-center flex flex-col items-center gap-3 shadow-sm">
            <h2 className="font-display text-headline-md text-ink-dark">
              No matching FAQs found
            </h2>
            <p className="font-body text-body-md text-ink-muted">
              Try another keyword or ask our Lahore dispatch desk below.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="rounded-full bg-honey-gold text-ink-dark px-6 py-2.5 font-label text-label-md"
            >
              Show all FAQs
            </button>
          </div>
        ) : (
          filteredGroups.map((group) => (
            <div
              key={group.category}
              className="bg-card-surface border border-cream-border rounded-xl p-6 sm:p-8 flex flex-col gap-4 shadow-sm"
            >
              <h2 className="font-display text-headline-md text-ink-dark">
                {group.category}
              </h2>
              {group.items.map((item) => (
                <details
                  key={item.question}
                  open={item.defaultOpen || Boolean(searchQuery.trim())}
                  className="bg-canvas-bg border border-cream-border rounded-lg p-5"
                >
                  <summary className="font-display text-title-lg text-ink-dark cursor-pointer list-none flex items-center justify-between gap-4">
                    <span>{item.question}</span>
                    <ChevronDown
                      className="size-5 text-pail-blue shrink-0"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="font-body text-body-md text-ink-muted pt-3">{item.answer}</p>
                </details>
              ))}
            </div>
          ))
        )}
      </section>

      {/* CONTACT SECTION */}
      <section id="contact-section" className="flex flex-col gap-8">
        <div className="flex items-center gap-4">
          <span className="font-display text-display-lg-mobile sm:text-display-lg text-pail-blue tabular-nums">
            02
          </span>
          <h2 className="font-display text-headline-lg-mobile sm:text-headline-lg text-ink-dark">
            Contact Dairi
          </h2>
        </div>

        {/* 4 Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch">
          <div className="bg-card-surface border border-cream-border rounded-xl p-6 flex flex-col gap-2 shadow-sm h-full">
            <Phone className="size-6 text-pail-blue" aria-hidden="true" />
            <h3 className="font-display text-title-lg text-ink-dark">Phone</h3>
            <p className="font-body text-body-md text-ink-muted tabular-nums">
              {siteConfig.phone}
            </p>
          </div>

          <div className="bg-card-surface border border-cream-border rounded-xl p-6 flex flex-col gap-2 shadow-sm h-full">
            <MessageCircle className="size-6 text-meadow-green" aria-hidden="true" />
            <h3 className="font-display text-title-lg text-ink-dark">WhatsApp</h3>
            <p className="font-body text-body-md text-ink-muted tabular-nums">
              {siteConfig.whatsapp}
            </p>
          </div>

          <div className="bg-card-surface border border-cream-border rounded-xl p-6 flex flex-col gap-2 shadow-sm h-full">
            <MapPin className="size-6 text-pail-blue" aria-hidden="true" />
            <h3 className="font-display text-title-lg text-ink-dark">Dispatch hub</h3>
            <p className="font-body text-body-md text-ink-muted">
              {siteConfig.dispatchAddress}
            </p>
          </div>

          <div className="bg-card-surface border border-cream-border rounded-xl p-6 flex flex-col gap-2 shadow-sm h-full">
            <Clock className="size-6 text-ghee-amber" aria-hidden="true" />
            <h3 className="font-display text-title-lg text-ink-dark">Timings</h3>
            <p className="font-body text-body-md text-ink-muted">
              TODO — confirm dispatch timings
            </p>
          </div>
        </div>

        {/* Simple Contact Form */}
        <div className="bg-card-surface border border-cream-border rounded-xl p-6 sm:p-8 shadow-sm">
          <h3 className="font-display text-headline-md text-ink-dark pb-4">
            Send us a message
          </h3>
          {contactSubmitted ? (
            <div className="bg-vanilla-cream border-2 border-meadow-green rounded-lg p-5 flex flex-col gap-3">
              <div className="flex items-center gap-2 text-meadow-green font-label text-label-lg">
                <CheckCircle2 className="size-5 shrink-0" aria-hidden="true" />
                <span>Demo enquiry noted for {contactName}</span>
              </div>
              <p className="font-body text-body-md text-ink-dark">
                Contact form submissions are currently demo-only. For immediate assistance, reach
                our dispatch desk via WhatsApp.
              </p>
              <button
                type="button"
                onClick={() => {
                  setContactSubmitted(false);
                  setContactMessage("");
                }}
                className="self-start rounded-full bg-pail-blue text-light-on-primary px-5 py-2 font-label text-label-md"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleContactSubmit}
              className="grid grid-cols-1 md:grid-cols-2 gap-5"
            >
              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-name" className="font-label text-label-md text-ink-dark">
                  Your name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Ayesha Khan"
                  className="rounded-lg border border-cream-border bg-canvas-bg px-4 py-3 font-body text-body-md text-ink-dark focus:outline-none focus:ring-2 focus:ring-pail-blue"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-phone"
                  className="font-label text-label-md text-ink-dark"
                >
                  Phone number
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  required
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  placeholder="+92 300 1234567"
                  className="rounded-lg border border-cream-border bg-canvas-bg px-4 py-3 font-body text-body-md text-ink-dark focus:outline-none focus:ring-2 focus:ring-pail-blue"
                />
              </div>
              <div className="md:col-span-2 flex flex-col gap-1.5">
                <label htmlFor="contact-msg" className="font-label text-label-md text-ink-dark">
                  Message
                </label>
                <textarea
                  id="contact-msg"
                  rows={3}
                  required
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  placeholder="Tell us your order number or question..."
                  className="rounded-lg border border-cream-border bg-canvas-bg px-4 py-3 font-body text-body-md text-ink-dark focus:outline-none focus:ring-2 focus:ring-pail-blue"
                />
              </div>
              <div className="md:col-span-2 flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-pail-blue text-light-on-primary px-8 py-3.5 font-label text-label-lg hover:bg-deep-blue transition-colors"
                >
                  <span>Send message</span>
                  <Send className="size-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          )}
        </div>

        {/* "Chat on WhatsApp" Gold Banner */}
        <div className="relative bg-honey-gold text-ink-dark rounded-xl p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 sm:gap-8 overflow-hidden">
          <div
            className="hidden md:block absolute -left-1 top-1/2 -translate-y-1/2 w-5 h-10 bg-canvas-bg rounded-r-full"
            aria-hidden="true"
          />
          <div
            className="hidden md:block absolute -right-1 top-1/2 -translate-y-1/2 w-5 h-10 bg-canvas-bg rounded-l-full"
            aria-hidden="true"
          />
          <div className="flex flex-col gap-1">
            <h3 className="font-display text-headline-lg-mobile sm:text-headline-lg text-ink-dark">
              Need a quick reply?
            </h3>
            <p className="font-body text-body-md sm:text-body-lg text-ink-dark">
              Our Lahore dispatch desk replies fastest on WhatsApp.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setWhatsAppOpen(true)}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-pail-blue text-light-on-primary px-7 py-4 font-label text-label-lg hover:bg-deep-blue transition-colors shrink-0"
          >
            <MessageCircle className="size-5" aria-hidden="true" />
            <span>Chat on WhatsApp</span>
          </button>
        </div>
      </section>
    </main>
  );
}
