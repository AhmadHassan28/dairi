import type { Metadata } from "next";
import { Suspense } from "react";
import { Fraunces, Poppins } from "next/font/google";
import "./globals.css";
import { StoreUiProvider } from "@/components/layout/StoreUiProvider";
import TopNotice from "@/components/layout/TopNotice";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingActions from "@/components/layout/FloatingActions";
import CitySelectorModal from "@/components/layout/CitySelectorModal";
import MobileMenu from "@/components/layout/MobileMenu";
import SupportModals from "@/components/layout/SupportModals";
import CartDrawer from "@/components/cart/CartDrawer";
import { siteConfig } from "@/config/site";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Dairi — Farm-to-Door Dairy & Honey",
  description:
    "Fresh cream and butter delivered chilled in Lahore, plus desi ghee and raw honey across 4 cities in Pakistan.",
  metadataBase: new URL(siteConfig.siteUrl),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Dairi",
    title: "Dairi - Farm-to-Door Dairy & Honey",
    description: "Fresh dairy and raw honey delivered to your door.",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dairi - Farm-to-Door Dairy & Honey",
    description: "Fresh dairy and raw honey delivered to your door.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-canvas-bg font-body text-ink-dark">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: siteConfig.name,
              url: siteConfig.siteUrl,
              description: siteConfig.tagline,
            }),
          }}
        />
        <StoreUiProvider>
          <TopNotice />
          <Suspense fallback={<div className="h-[68px] md:h-[116px] bg-pail-blue" />}>
            <Header />
          </Suspense>
          <div className="flex-1 min-w-0 w-full">{children}</div>
          <Suspense fallback={<div className="h-48 bg-pail-blue rounded-xl mx-4 sm:mx-6 lg:mx-12" />}>
            <Footer />
          </Suspense>
          <Suspense fallback={null}>
            <FloatingActions />
          </Suspense>
          <CitySelectorModal />
          <CartDrawer />
          <MobileMenu />
          <SupportModals />
        </StoreUiProvider>
      </body>
    </html>
  );
}
