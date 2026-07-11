'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';

import ProductOrderForm from '@/components/ProductOrderForm';
import LazyReveal from '@/components/LazyReveal';
import { PRODUCT_LIST, PRODUCTS } from '@/data/products';

export default function ProductsSection() {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const searchParams = useSearchParams();

  useEffect(() => {
    const productParam = searchParams.get('product');
    if (productParam && PRODUCTS[productParam]) {
      setOpenSlug(productParam);
      setTimeout(() => {
        formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }, [searchParams]);

  const handleOpenProduct = (slug: string) => {
    setOpenSlug(slug);
    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  const openProduct = openSlug ? PRODUCTS[openSlug] : null;

  return (
    <section id="products" className="py-12 sm:py-20 bg-[#fbf5ee] scroll-mt-20 sm:scroll-mt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <LazyReveal className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-4xl font-bold mb-3 sm:mb-4 text-primary">قائمة المنتجات</h2>
          <p className="text-muted text-base sm:text-lg">اختر ما يناسب ذوقك من مخبوزاتنا الطازجة</p>
        </LazyReveal>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-8">
          {PRODUCT_LIST.map((product, index) => (
            <LazyReveal key={product.id} delayMs={index * 120}>
              <div
                className={`bg-card rounded-xl sm:rounded-2xl shadow-card overflow-hidden flex flex-col border-2 transition-all h-full ${
                  openSlug === product.slug
                    ? 'border-secondary shadow-warm'
                    : 'border-border hover:-translate-y-1'
                }`}
              >
                <div className="relative h-32 sm:h-56 w-full bg-[#f4ebd9]">
                  <Image
                    src={product.imageUrl}
                    alt={product.nameAr}
                    fill
                    loading="lazy"
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 33vw"
                  />
                </div>

                <div className="p-3 sm:p-5 flex flex-col flex-grow">
                  <h3 className="text-sm sm:text-xl font-bold mb-1 sm:mb-2 leading-snug">{product.nameAr}</h3>
                  <p className="text-muted text-xs sm:text-sm mb-3 sm:mb-4 flex-grow line-clamp-2 sm:line-clamp-none hidden sm:block">
                    {product.descriptionAr}
                  </p>

                  <div className="mt-auto">
                    <button
                      type="button"
                      onClick={() => handleOpenProduct(product.slug)}
                      className={`w-full px-2 sm:px-4 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-colors ${
                        openSlug === product.slug
                          ? 'bg-secondary text-white'
                          : 'bg-primary text-white hover:bg-muted'
                      }`}
                    >
                      {openSlug === product.slug ? 'مختار' : 'عرض الخيارات'}
                    </button>
                  </div>
                </div>
              </div>
            </LazyReveal>
          ))}
        </div>

        {openProduct && (
          <div key={openSlug} ref={formRef} className="mt-10 scroll-mt-28 landing-reveal-up">
            <ProductOrderForm
              product={openProduct}
              onClose={() => setOpenSlug(null)}
            />
          </div>
        )}
      </div>
    </section>
  );
}
