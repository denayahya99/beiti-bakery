'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';

import FlavorPicker from '@/components/FlavorPicker';
import AddonsPicker, {
  AddonQuantity,
  createEmptyAddons,
  getAddonsTotal,
} from '@/components/AddonsPicker';
import { DEFAULT_FLAVOR_ID, FLAVORS, Product } from '@/data/products';
import { useCartStore } from '@/store/useCartStore';
import type { FlavorId } from '@/data/products';

interface ProductOrderFormProps {
  product: Product;
  onClose?: () => void;
}

export default function ProductOrderForm({ product, onClose }: ProductOrderFormProps) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [optionsCollapsed, setOptionsCollapsed] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');
  const [flavors, setFlavors] = useState<FlavorId[]>([]);
  const [addons, setAddons] = useState<AddonQuantity[]>(createEmptyAddons);

  const configSectionRef = useRef<HTMLDivElement>(null);
  const addItem = useCartStore((state) => state.addItem);

  const selectedOptionData = useMemo(
    () => product.options.find((o) => o.id === selectedOption),
    [product, selectedOption]
  );

  const pieceCount = selectedOptionData?.pieces ?? 0;

  useEffect(() => {
    setSelectedOption(null);
    setOptionsCollapsed(false);
    setQuantity(1);
    setNotes('');
    setAddons(createEmptyAddons());
    setFlavors([]);
  }, [product.slug]);

  useEffect(() => {
    if (pieceCount > 0) {
      setFlavors(Array.from({ length: pieceCount }, () => DEFAULT_FLAVOR_ID));
    } else {
      setFlavors([]);
    }
  }, [pieceCount]);

  useEffect(() => {
    if (!selectedOption || !optionsCollapsed) return;

    const timer = setTimeout(() => {
      configSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 150);

    return () => clearTimeout(timer);
  }, [selectedOption, optionsCollapsed]);

  const handleSelectOption = (optionId: number) => {
    setSelectedOption(optionId);
    setOptionsCollapsed(true);
  };

  const handleChangeOption = () => {
    setOptionsCollapsed(false);
  };

  const handleFlavorChange = (index: number, flavorId: FlavorId) => {
    setFlavors((prev) => {
      const next = [...prev];
      next[index] = flavorId;
      return next;
    });
  };

  const handleAddonChange = (id: AddonQuantity['id'], qty: number) => {
    setAddons((prev) =>
      prev.map((addon) =>
        addon.id === id ? { ...addon, quantity: qty } : addon
      )
    );
  };

  const addonsTotal = getAddonsTotal(addons);
  const orderTotal = selectedOptionData
    ? (selectedOptionData.price + addonsTotal) * quantity
    : 0;

  const handleAddToCart = () => {
    if (!selectedOptionData) {
      alert('يرجى اختيار الوجبة');
      return;
    }

    const flavorDetails = product.hasFlavorSelection
      ? flavors.map((flavorId, index) => ({
          piece: index + 1,
          nameAr: FLAVORS.find((f) => f.id === flavorId)?.nameAr ?? '',
        }))
      : undefined;

    const selectedAddons = addons
      .filter((a) => a.quantity > 0)
      .map((a) => ({
        id: a.id,
        nameAr: a.nameAr,
        quantity: a.quantity,
        unitPrice: a.unitPrice,
      }));

    addItem({
      productSlug: product.slug,
      productNameAr: product.nameAr,
      optionId: selectedOptionData.id,
      optionNameAr: selectedOptionData.nameAr,
      quantity,
      unitPrice: selectedOptionData.price,
      imageUrl: product.imageUrl,
      notes: notes || undefined,
      flavors: flavorDetails,
      addons: selectedAddons.length > 0 ? selectedAddons : undefined,
      addonsTotal: addonsTotal > 0 ? addonsTotal : undefined,
    });

    alert('تمت الإضافة إلى السلة بنجاح!');
    onClose?.();
  };

  return (
    <div className="bg-white rounded-3xl border-2 border-border shadow-warm overflow-hidden">
      <div className="flex flex-col lg:flex-row">
        <div className="lg:w-72 bg-[#f4ebd9] p-6 flex flex-col items-center justify-center shrink-0">
          <div className="relative w-40 h-40 rounded-2xl overflow-hidden shadow-card mb-4">
            <Image
              src={product.imageUrl}
              alt={product.nameAr}
              fill
              className="object-cover"
              sizes="160px"
            />
          </div>
          <h3 className="text-2xl font-bold text-[#b37039] text-center">{product.nameAr}</h3>
          <p className="text-sm text-muted text-center mt-2">{product.descriptionAr}</p>
        </div>

        <div className="flex-1 p-4 sm:p-6 lg:p-8">
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="text-muted hover:text-primary mb-4 text-sm font-bold transition-colors"
            >
              ✕ إغلاق
            </button>
          )}

          <div className="mb-6">
            <h4 className="text-xl font-bold text-primary mb-4">الخيارات المتاحة:</h4>

            {optionsCollapsed && selectedOptionData ? (
              <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 rounded-2xl border-2 border-secondary bg-[#FFF9F1]">
                {selectedOptionData.badgeAr && (
                  <span className="absolute -top-2.5 left-4 bg-accent text-white text-xs px-3 py-1 rounded-full font-bold">
                    ★ {selectedOptionData.badgeAr}
                  </span>
                )}
                <div className="min-w-0">
                  <span className="block font-bold text-primary text-base sm:text-lg">
                    {selectedOptionData.nameAr}
                  </span>
                  {selectedOptionData.detailsAr && (
                    <span className="block text-sm text-muted">{selectedOptionData.detailsAr}</span>
                  )}
                </div>
                <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                  <span className="font-bold text-lg sm:text-xl text-secondary">₪ {selectedOptionData.price}</span>
                  <button
                    type="button"
                    onClick={handleChangeOption}
                    className="text-sm font-bold text-secondary hover:text-primary underline transition-colors"
                  >
                    تغيير
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {product.options.map((opt) => (
                  <label
                    key={opt.id}
                    className={`relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                      selectedOption === opt.id
                        ? 'border-secondary bg-[#FFF9F1]'
                        : 'border-border hover:border-muted/40'
                    }`}
                  >
                    {opt.badgeAr && (
                      <span className="absolute -top-2.5 left-4 bg-accent text-white text-xs px-3 py-1 rounded-full font-bold">
                        ★ {opt.badgeAr}
                      </span>
                    )}
                    <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                      <input
                        type="radio"
                        name={`option-${product.slug}`}
                        checked={selectedOption === opt.id}
                        onChange={() => handleSelectOption(opt.id)}
                        className="w-5 h-5 accent-secondary shrink-0"
                      />
                      <div className="min-w-0">
                        <span className="block font-bold text-primary text-sm sm:text-base">{opt.nameAr}</span>
                        {opt.detailsAr && (
                          <span className="block text-xs sm:text-sm text-muted">{opt.detailsAr}</span>
                        )}
                      </div>
                    </div>
                    <span className="font-bold text-base sm:text-lg text-secondary shrink-0 self-end sm:self-auto">₪ {opt.price}</span>
                  </label>
                ))}
              </div>
            )}
          </div>

          {selectedOptionData && optionsCollapsed && (
            <div ref={configSectionRef} className="scroll-mt-28">
              {product.hasFlavorSelection && pieceCount > 0 && (
                <div className="mb-6 pt-4 border-t border-border/60">
                  <FlavorPicker
                    pieceCount={pieceCount}
                    flavors={flavors}
                    onChange={handleFlavorChange}
                  />
                </div>
              )}

              {product.hasFlavorSelection && pieceCount > 0 && (
                <div className="mb-6">
                  <AddonsPicker addons={addons} onChange={handleAddonChange} />
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-bold text-primary mb-2">الكمية:</label>
                  <div className="flex items-center border-2 border-border rounded-2xl overflow-hidden h-12">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 h-full bg-[#FFF9F1] text-primary hover:bg-border transition-colors text-xl font-bold"
                    >
                      −
                    </button>
                    <span className="w-full text-center font-bold">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-4 h-full bg-[#FFF9F1] text-primary hover:bg-border transition-colors text-xl font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-primary mb-2">
                    ملاحظات خاصة (اختياري):
                  </label>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full border-2 border-border rounded-2xl px-4 py-3 focus:outline-none focus:border-secondary transition-colors"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between mb-5">
                <span className="font-bold text-primary">المجموع:</span>
                <span className="font-bold text-2xl text-secondary">₪ {orderTotal}</span>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="w-full bg-primary hover:bg-muted text-white text-lg font-bold py-4 rounded-2xl shadow-warm transition-transform active:scale-[0.98]"
              >
                أضف إلى السلة
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
