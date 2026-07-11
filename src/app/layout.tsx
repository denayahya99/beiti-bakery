import type { Metadata, Viewport } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import Providers from "./providers";

const cairo = Cairo({ subsets: ["arabic"], variable: "--font-cairo" });

export const metadata: Metadata = {
  title: "بيتي بيكري | مخبوز بحب",
  description: "طعم البيت في كل لقمة. كوكيز طازج محضّر بحب.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#b37039",
};

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingCartButton from '@/components/FloatingCartButton';
import LandingSplash from '@/components/LandingSplash';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.variable} font-cairo bg-background text-primary antialiased flex flex-col min-h-screen`}>
        <Providers>
          <LandingSplash>
            <Header />
            <div className="flex-grow pt-16 sm:pt-20">
              {children}
            </div>
            <FloatingCartButton />
            <Footer />
          </LandingSplash>
        </Providers>
      </body>
    </html>
  );
}
