'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCartStore } from '@/store/useCartStore';
import { Menu, ShoppingCart, X } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function Header() {
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const getTotalItems = useCartStore((state) => state.getTotalItems);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const navLinks = [
    { href: '/', label: 'الرئيسية' },
    { href: '/#products', label: 'قائمة المنتجات' },
    { href: '/#reviews', label: 'اراء ومشاركات الزباين' },
    { href: '/#contact', label: 'تواصل معنا' },
  ];

  const handleNavClick = () => setMenuOpen(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card shadow-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2.5 min-w-0" onClick={handleNavClick}>
          <div className="shrink-0 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-[#FFF9F1] border border-border">
            <Image
              src="/images/logo-house.png"
              alt="بيتي بيكري"
              width={32}
              height={32}
              className="h-6 w-6 sm:h-7 sm:w-7 object-contain"
              priority
            />
          </div>
          <div className="flex flex-col items-start min-w-0 overflow-visible">
            <span className="font-bold text-base sm:text-xl text-primary leading-normal pb-0.5 whitespace-nowrap">
              بيتي بيكري
            </span>
            <span className="text-[10px] sm:text-xs text-muted leading-normal">مخبوز بحب</span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-6 font-bold text-primary text-sm">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-secondary transition-colors whitespace-nowrap">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          <Link href="/cart" className="relative text-primary hover:text-secondary transition-colors p-1">
            <ShoppingCart size={24} className="sm:w-7 sm:h-7" />
            {mounted && getTotalItems() > 0 && (
              <span className="absolute -top-1 -right-1 bg-accent text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {getTotalItems()}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 text-primary hover:text-secondary transition-colors"
            aria-label={menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <>
          <div
            className="lg:hidden fixed inset-0 top-16 sm:top-20 bg-black/30 z-40"
            onClick={() => setMenuOpen(false)}
          />
          <nav className="lg:hidden fixed top-16 sm:top-20 left-0 right-0 z-50 bg-card border-t border-border shadow-warm px-4 py-4 flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="block w-full text-center py-3 px-4 rounded-xl font-bold text-primary hover:bg-[#FFF9F1] hover:text-secondary transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </>
      )}
    </header>
  );
}
