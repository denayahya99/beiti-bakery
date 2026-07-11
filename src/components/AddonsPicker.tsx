'use client';

import { useState } from 'react';
import { ADDONS, ADDON_UNIT_PRICE, AddonId } from '@/data/products';
import { Minus, Plus } from 'lucide-react';

export interface AddonQuantity {
  id: AddonId;
  nameAr: string;
  quantity: number;
  unitPrice: number;
}

interface AddonsPickerProps {
  addons: AddonQuantity[];
  onChange: (id: AddonId, quantity: number) => void;
}

export function getAddonCharge(quantity: number, unitPrice = ADDON_UNIT_PRICE): number {
  if (quantity <= 0) return 0;
  return (quantity - 1) * unitPrice;
}

export function getAddonsTotal(addons: AddonQuantity[]): number {
  return addons.reduce(
    (sum, addon) => sum + getAddonCharge(addon.quantity, addon.unitPrice),
    0
  );
}

export default function AddonsPicker({ addons, onChange }: AddonsPickerProps) {
  const [showFreeMessage, setShowFreeMessage] = useState(false);

  const handleIncrease = (id: AddonId, qty: number) => {
    const nextQty = qty + 1;
    if (qty === 0) {
      setShowFreeMessage(true);
      setTimeout(() => setShowFreeMessage(false), 4000);
    }
    onChange(id, nextQty);
  };

  return (
    <div className="border-2 border-border rounded-3xl p-6 bg-[#FFFDF9]">
      <h3 className="text-xl font-bold text-primary mb-1">إضافات (اختياري)</h3>
      <p className="text-sm text-muted mb-3">الإضافة الأولى مجانية — من الثانية +{ADDON_UNIT_PRICE}₪</p>

      {showFreeMessage && (
        <div className="mb-4 rounded-2xl border-2 border-secondary/30 bg-[#FFF9F1] px-4 py-3 text-sm font-bold text-secondary">
          🎁 الإضافة الأولى مجانية! الإضافات الإضافية بـ {ADDON_UNIT_PRICE}₪ لكل واحدة.
        </div>
      )}

      <div className="space-y-3">
        {ADDONS.map((addon) => {
          const current = addons.find((a) => a.id === addon.id);
          const qty = current?.quantity ?? 0;
          const lineTotal = getAddonCharge(qty, addon.price);

          return (
            <div
              key={addon.id}
              className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 bg-white border border-border rounded-2xl px-4 py-3"
            >
              <div className="flex items-center justify-between sm:justify-start gap-3">
                <div className="flex items-center gap-2 bg-[#FFF9F1] border border-border rounded-full p-1">
                  <button
                    type="button"
                    onClick={() => onChange(addon.id, Math.max(0, qty - 1))}
                    className="w-8 h-8 flex items-center justify-center rounded-full border border-border text-primary hover:bg-border transition-colors"
                    aria-label="تقليل"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="w-6 text-center font-bold text-primary">{qty}</span>
                  <button
                    type="button"
                    onClick={() => handleIncrease(addon.id, qty)}
                    className="w-8 h-8 flex items-center justify-center rounded-full bg-secondary text-white hover:bg-accent transition-colors"
                    aria-label="زيادة"
                  >
                    <Plus size={16} />
                  </button>
                </div>
                <span className="text-sm font-bold text-secondary">
                  {qty === 0
                    ? 'الأولى مجانية'
                    : lineTotal === 0
                      ? 'مجاناً'
                      : `+₪${lineTotal}`}
                </span>
              </div>
              <span className="font-bold text-primary text-sm sm:text-base text-right sm:text-left">
                {addon.nameAr}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function createEmptyAddons(): AddonQuantity[] {
  return ADDONS.map((addon) => ({
    id: addon.id,
    nameAr: addon.nameAr,
    quantity: 0,
    unitPrice: addon.price,
  }));
}
