
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CartProvider } from "@/context/CartContext";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),

  title: {
    default: "ShoesBazar | Find Your Perfect Pair",
    template: "%s | ShoesBazar",
  },

  description:
    "Discover stylish sneakers, sports shoes and everyday footwear at ShoesBazar. Explore our collection and find your perfect pair.",

  keywords: [
    "ShoesBazar",
    "Shoes Online Nepal",
    "Sneakers Nepal",
    "Sports Shoes",
    "Casual Shoes",
    "Men Shoes",
    "Women Shoes",
    "Online Shoe Store Nepal",
  ],

  applicationName: "ShoesBazar",

  openGraph: {
    title: "ShoesBazar | Find Your Perfect Pair",
    description:
      "Explore stylish and comfortable footwear at ShoesBazar.",
    siteName: "ShoesBazar",
    type: "website",
    locale: "en_US",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen flex flex-col bg-white text-[#202020] antialiased">

        <CartProvider>
          {/* Main Website Navigation */}
          <Navbar />

          {/* Page Content */}
          <main className="flex-1 w-full">
            {children}
          </main>

          {/* Website Footer */}
          <Footer />
        </CartProvider>

      </body>
    </html>
  );
}
