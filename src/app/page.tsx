import Link from "next/link";
import { Suspense } from "react";
import ProductsSection from "@/components/ProductsSection";
import CustomerSharesScroll from "@/components/CustomerSharesScroll";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-background text-primary">
      <section className="w-full">
        <div className="relative w-full h-[50vh] sm:h-[60vh] min-h-[360px] sm:min-h-[500px] overflow-hidden">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
            aria-label="بيتي بيكري"
          >
            <source src="/videos/hero.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="flex justify-center py-6 sm:py-8 bg-background">
          <Link
            href="/#products"
            className="inline-block bg-primary hover:bg-muted text-white px-10 sm:px-12 py-3 sm:py-4 rounded-full text-lg sm:text-xl font-bold shadow-warm transition-transform active:scale-95"
          >
            اطلب الآن
          </Link>
        </div>
      </section>

      <Suspense fallback={<div className="py-20 bg-[#fbf5ee]" />}>
        <ProductsSection />
      </Suspense>

      <CustomerSharesScroll />
    </main>
  );
}
