import { AuthSession } from "@/components/AuthSession";
import type { Metadata } from "next";
import { Newsreader, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { ToastProvider } from "@/components/ui/Toast";

const displayFont = Newsreader({ variable: "--font-display", subsets: ["latin"], weight: ["400", "500", "600", "700"], style: ["normal", "italic"] });
const bodyFont = Manrope({ variable: "--font-body", subsets: ["latin"], weight: ["300", "400", "500", "600", "700", "800"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://johnvarelix.com"),
  title: "JOHN VARELIX — Body Care, Skincare & Everyday Essentials",
  description: "Explore body care, hair care, skin care, fragrance, and curated sets from JOHN VARELIX LLC.",
  openGraph: { title: "JOHN VARELIX — Body Care, Skincare & Everyday Essentials", description: "Botanical body care made with plant-based ingredients.", type: "website", locale: "en_US" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[var(--bg)] text-[var(--text)]">
        <ToastProvider>
          <AuthSession />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <CookieBanner />
          <div className="noise-overlay" />
        </ToastProvider>
      </body>
    </html>
  );
}