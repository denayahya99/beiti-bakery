'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useCartStore } from '@/store/useCartStore';
import CheckoutForm from '@/components/CheckoutForm';
import { Trash2, Plus, Minus } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function CartPage() {
  const [mounted, setMounted] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const cartItems = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);
  const getSubtotal = useCartStore((state) => state.getSubtotal);
  const getItemTotal = useCartStore((state) => state.getItemTotal);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="min-h-screen bg-background" />;
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-background px-4">
        <div className="w-24 h-24 bg-[#f4ebd9] rounded-full flex items-center justify-center mb-6">
          <span className="text-4xl">🛒</span>
        </div>
        <h2 className="text-3xl font-bold text-primary mb-4">السلة فارغة</h2>
        <p className="text-muted text-lg mb-8">لم تقم بإضافة أي منتجات إلى سلتك بعد.</p>
        <Link
          href="/#products"
          className="bg-primary text-white px-8 py-3 rounded-full font-bold shadow-warm hover:bg-muted transition-colors"
        >
          متابعة التسوق
        </Link>
      </div>
    );
  }

  const total = getSubtotal();

  return (
    <div className="min-h-screen bg-background py-8 sm:py-12 px-4 sm:px-6 md:px-8 max-w-5xl mx-auto">
      <h1 className="text-2xl sm:text-4xl font-bold text-primary mb-6 sm:mb-8">
        {showCheckout ? 'إتمام الطلب' : 'سلة المشتريات'}
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
        {!showCheckout && (
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-3xl p-4 sm:p-6 shadow-card border border-border relative"
              >
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  className="absolute top-4 sm:top-6 left-4 sm:left-6 text-muted hover:text-red-500 transition-colors p-2"
                  title="إزالة المنتج"
                >
                  <Trash2 size={20} />
                </button>

                <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6 pr-0 pl-10">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 bg-[#f4ebd9] rounded-2xl flex-shrink-0 relative overflow-hidden">
                    <Image
                      src={item.imageUrl}
                      alt={item.productNameAr}
                      fill
                      className="object-cover"
                      sizes="96px"
                    />
                  </div>

                  <div className="flex-grow w-full">
                    <h3 className="text-lg sm:text-xl font-bold text-primary mb-1">
                      {item.productNameAr}
                    </h3>
                    <p className="text-muted text-sm mb-2">{item.optionNameAr}</p>

                    {item.flavors && item.flavors.length > 0 && (
                      <div className="mb-3 space-y-1">
                        <p className="text-xs font-bold text-primary">النكهات:</p>
                        <div className="flex flex-wrap gap-2">
                          {Object.entries(
                            item.flavors.reduce<Record<string, number>>((acc, f) => {
                              acc[f.nameAr] = (acc[f.nameAr] ?? 0) + 1;
                              return acc;
                            }, {})
                          ).map(([name, count]) => (
                            <span
                              key={name}
                              className="text-xs bg-[#FFF9F1] border border-border px-2 py-1 rounded-full text-muted"
                            >
                              {count > 1 ? `${name} ×${count}` : name}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {item.addons && item.addons.length > 0 && (
                      <div className="mb-3">
                        <p className="text-xs font-bold text-primary mb-1">إضافات:</p>
                        <div className="flex flex-wrap gap-2">
                          {item.addons.map((addon) => (
                            <span
                              key={addon.id}
                              className="text-xs bg-secondary/10 text-secondary px-2 py-1 rounded-full"
                            >
                              {addon.nameAr} ×{addon.quantity}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                  {item.notes && (
                    <p className="text-xs text-secondary/80 bg-secondary/10 px-2 py-1 rounded inline-block mb-3">
                      ملاحظة: {item.notes}
                    </p>
                  )}

                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center border border-border rounded-lg overflow-hidden">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-3 py-1 bg-background hover:bg-border transition-colors text-primary"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="px-4 font-bold text-primary">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-3 py-1 bg-background hover:bg-border transition-colors text-primary"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                      <span className="font-bold text-lg text-secondary">
                        ₪ {getItemTotal(item)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className={`${showCheckout ? 'lg:col-span-3 max-w-xl mx-auto w-full' : 'lg:col-span-1'}`}>
          {showCheckout ? (
            <CheckoutForm
              items={cartItems}
              total={total}
              onCancel={() => setShowCheckout(false)}
              onSuccess={() => {
                clearCart();
                setShowCheckout(false);
              }}
            />
          ) : (
            <div className="bg-card rounded-3xl p-6 sm:p-8 shadow-warm border border-border lg:sticky lg:top-24">
              <h3 className="text-xl sm:text-2xl font-bold text-primary mb-6">ملخص الطلب</h3>

              <div className="space-y-3 mb-6">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm text-muted">
                    <span className="truncate ml-2">
                      {item.productNameAr} ×{item.quantity}
                    </span>
                    <span className="font-bold text-primary shrink-0">
                      ₪ {getItemTotal(item)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between font-bold text-primary pt-4 border-t border-border/50 text-xl sm:text-2xl mb-6">
                <span>المجموع</span>
                <span className="text-secondary">₪ {total}</span>
              </div>

              <button
                type="button"
                onClick={() => setShowCheckout(true)}
                className="block w-full bg-secondary hover:bg-accent text-white text-center py-4 rounded-xl font-bold text-lg shadow-warm transition-colors"
              >
                إتمام الطلب
              </button>
              <Link
                href="/#products"
                className="block w-full text-center py-4 rounded-xl font-bold text-muted hover:text-primary transition-colors mt-2"
              >
                متابعة التسوق
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
