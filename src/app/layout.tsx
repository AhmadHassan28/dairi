import type { Metadata } from "next";
import { Fraunces, Poppins } from "next/font/google";
import "./globals.css";
import TopNotice from "@/components/layout/TopNotice";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingActions from "@/components/layout/FloatingActions";

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const poppins = Poppins({
  variable: "--font-ui",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Dairi | Pure Dairy & Raw Honey",
  description: "Farm-fresh dairy and raw honey delivered to your doorstep.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fraunces.variable} ${poppins.variable} h-full antialiased`}>
      <body className="min-h-full bg-canvas font-ui text-ink">
        <TopNotice />
        <Header />
        <main className="min-h-[50vh]">{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
