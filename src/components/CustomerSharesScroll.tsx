'use client';

import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';

const CUSTOMER_SHARES = [
  '/images/reviews/review-1.png',
  '/images/reviews/review-3.png',
  '/images/reviews/review-4.png',
  '/images/reviews/review-5.png',
  '/images/reviews/review-6.png',
  '/images/reviews/review-7.png',
];

export default function CustomerSharesScroll() {
  const [activeImage, setActiveImage] = useState<string | null>(null);

  const closeLightbox = useCallback(() => setActiveImage(null), []);

  useEffect(() => {
    if (!activeImage) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeImage, closeLightbox]);

  return (
    <>
      <section
        id="reviews"
        className="py-16 sm:py-24 scroll-mt-20 sm:scroll-mt-28 bg-background overflow-hidden"
      >
        <div className="text-center mb-8 sm:mb-12 px-4">
          <h2 className="text-2xl sm:text-4xl font-bold text-primary">
            اراء ومشاركات الزباين
          </h2>
          <p className="text-muted text-sm sm:text-base mt-2">اضغط على الصورة لعرضها بالحجم الكامل</p>
        </div>

        <div className="overflow-x-auto py-6 pb-4 snap-x snap-mandatory scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex w-max min-w-full justify-center gap-4 sm:gap-5 px-4 sm:px-8 mx-auto">
            {CUSTOMER_SHARES.map((image, index) => (
              <button
                key={image}
                type="button"
                onClick={() => setActiveImage(image)}
                className="snap-center shrink-0 w-[150px] sm:w-[180px] transition-transform duration-300 ease-out hover:scale-110 active:scale-110 hover:z-10 active:z-10 cursor-zoom-in text-right"
                aria-label={`عرض مشاركة زبون ${index + 1} بالحجم الكامل`}
              >
                <div className="bg-white rounded-2xl p-2 shadow-card border border-border h-[270px] sm:h-[320px]">
                  <div className="relative w-full h-full rounded-xl overflow-hidden bg-[#f4ebd9]">
                    <Image
                      src={image}
                      alt={`مشاركة زبون ${index + 1}`}
                      fill
                      sizes="180px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {activeImage && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/85 p-4 sm:p-8 landing-fade-in"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="عرض الصورة بالحجم الكامل"
        >
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute top-4 left-4 sm:top-6 sm:left-6 z-10 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white text-2xl leading-none flex items-center justify-center transition-colors"
            aria-label="إغلاق"
          >
            ×
          </button>

          <div
            className="relative w-full max-w-3xl h-[85vh]"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={activeImage}
              alt="مشاركة زبون"
              fill
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-contain"
              priority
            />
          </div>
        </div>
      )}
    </>
  );
}
