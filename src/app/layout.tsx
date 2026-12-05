import type { Metadata } from "next";
import { Fraunces, Poppins } from "next/font/google";
import "./globals.css";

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
      <body className="min-h-full bg-canvas font-ui text-ink">{children}</body>
    </html>
  );
}
