'use client';

import { useState } from 'react';
import { CartItem } from '@/store/useCartStore';
import {
  CheckoutDetails,
  generateWhatsAppMessage,
  getWhatsAppUrl,
} from '@/utils/generateWhatsAppMessage';

interface CheckoutFormProps {
  items: CartItem[];
  total: number;
  onCancel: () => void;
  onSuccess: () => void;
}

export default function CheckoutForm({
  items,
  total,
  onCancel,
  onSuccess,
}: CheckoutFormProps) {
  const [fullName, setFullName] = useState('');
  const [needsDelivery, setNeedsDelivery] = useState(false);
  const [deliveryArea, setDeliveryArea] = useState('');
  const [orderNote, setOrderNote] = useState('');

  const orderSummary = items
    .map((item) => `${item.productNameAr} — ${item.optionNameAr}`)
    .join(' | ');

  const handleSubmit = () => {
    if (!fullName.trim()) {
      alert('يرجى إدخال الاسم الكامل');
      return;
    }

    if (needsDelivery && !deliveryArea.trim()) {
      alert('يرجى إدخال اسم البلد / المنطقة للتوصيل');
      return;
    }

    const checkout: CheckoutDetails = {
      fullName: fullName.trim(),
      needsDelivery,
      deliveryArea: needsDelivery ? deliveryArea.trim() : undefined,
      orderNote: orderNote.trim() || undefined,
    };

    const message = generateWhatsAppMessage(items, total, checkout);
    const url = getWhatsAppUrl(message);

    window.open(url, '_blank');
    onSuccess();
  };

  return (
    <div className="bg-[#FFFDF9] rounded-3xl p-5 sm:p-8 border-2 border-border shadow-warm">
      <h3 className="text-xl sm:text-2xl font-bold text-primary mb-2">إتمام الطلب</h3>
      <p className="text-sm text-muted mb-6 leading-relaxed">{orderSummary}</p>

      <div className="space-y-5">
        <div>
          <label className="block text-sm font-bold text-primary mb-2">
            الاسم الكامل <span className="text-secondary">*</span>
          </label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="أدخل اسمك الكامل"
            className="w-full border-2 border-border rounded-2xl px-4 py-3 focus:outline-none focus:border-secondary transition-colors bg-white"
          />
        </div>

        <div className="border-2 border-border rounded-2xl p-4 bg-white space-y-4">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={needsDelivery}
              onChange={(e) => setNeedsDelivery(e.target.checked)}
              className="w-5 h-5 accent-secondary shrink-0"
            />
            <span className="font-bold text-primary">أحتاج توصيل للطلب</span>
          </label>

          {needsDelivery && (
            <div>
              <label className="block text-sm font-bold text-primary mb-2">
                اسم البلد / المنطقة <span className="text-secondary">*</span>
              </label>
              <input
                type="text"
                value={deliveryArea}
                onChange={(e) => setDeliveryArea(e.target.value)}
                placeholder="مثال: الناصرة، حيفا، القدس..."
                className="w-full border-2 border-border rounded-2xl px-4 py-3 focus:outline-none focus:border-secondary transition-colors"
              />
            </div>
          )}
        </div>

        <div>
          <label className="block text-sm font-bold text-primary mb-2">
            ملاحظة (اختياري)
          </label>
          <textarea
            value={orderNote}
            onChange={(e) => setOrderNote(e.target.value)}
            rows={3}
            className="w-full border-2 border-border rounded-2xl px-4 py-3 focus:outline-none focus:border-secondary transition-colors resize-none bg-white"
          />
        </div>
      </div>

      <div className="flex flex-col-reverse sm:flex-row gap-3 mt-8">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 py-4 rounded-2xl border-2 border-border bg-white text-primary font-bold hover:bg-[#FFF9F1] transition-colors"
        >
          إلغاء
        </button>
        <button
          type="button"
          onClick={handleSubmit}
          className="flex-[2] py-4 rounded-2xl bg-[#c9a87c] hover:bg-[#b37039] text-white font-bold text-base sm:text-lg shadow-warm transition-colors"
        >
          إرسال عبر واتساب — ₪{total}
        </button>
      </div>
    </div>
  );
}
