'use client';

import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useCartStore } from '@/store/useCartStore';

export default function FloatingCartButton() {
  const [mounted, setMounted] = useState(false);
  const getTotalItems = useCartStore((state) => state.getTotalItems);

  useEffect(() => {
    setMounted(true);
  }, []);

  const itemCount = mounted ? getTotalItems() : 0;

  return (
    <Link
      href="/cart"
      aria-label="السلة"
      className="fixed bottom-5 left-5 z-[60] flex h-16 w-16 items-center justify-center rounded-full bg-secondary text-white ring-4 ring-white shadow-[0_6px_24px_rgba(0,0,0,0.35)] transition-transform hover:scale-110 hover:bg-accent active:scale-95"
    >
      <ShoppingCart size={28} strokeWidth={2.5} />
      {itemCount > 0 && (
        <span className="absolute -top-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-primary text-xs font-bold text-white">
          {itemCount}
        </span>
      )}
    </Link>
  );
}
