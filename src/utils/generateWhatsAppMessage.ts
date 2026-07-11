import { CartItem } from '@/store/useCartStore';
import { WHATSAPP_NUMBER } from '@/data/contact';

export interface CheckoutDetails {
  fullName: string;
  needsDelivery: boolean;
  deliveryArea?: string;
  orderNote?: string;
}

function formatGroupedCounts(names: string[]): string {
  const counts = new Map<string, number>();

  for (const name of names) {
    counts.set(name, (counts.get(name) ?? 0) + 1);
  }

  return Array.from(counts.entries())
    .map(([name, count]) => (count > 1 ? `${name} ×${count}` : name))
    .join('، ');
}

function formatItem(item: CartItem, index: number): string {
  const lines = [
    `${index + 1}. ${item.productNameAr} — ${item.optionNameAr}`,
    `   الكمية: ${item.quantity}`,
    `   السعر: ₪${item.unitPrice + (item.addonsTotal ?? 0)} (للوحدة)`,
  ];

  if (item.flavors && item.flavors.length > 0) {
    const flavorText = formatGroupedCounts(item.flavors.map((f) => f.nameAr));
    lines.push(`   النكهات: ${flavorText}`);
  }

  if (item.addons && item.addons.length > 0) {
    const addonText = item.addons
      .map((a) => (a.quantity > 1 ? `${a.nameAr} ×${a.quantity}` : a.nameAr))
      .join('، ');
    lines.push(`   إضافات: ${addonText}`);
  }

  if (item.notes) {
    lines.push(`   ملاحظة المنتج: ${item.notes}`);
  }

  if (item.needsDelivery) {
    lines.push(`   توصيل: نعم${item.deliveryArea ? ` — ${item.deliveryArea}` : ''}`);
  }

  const itemTotal = (item.unitPrice + (item.addonsTotal ?? 0)) * item.quantity;
  lines.push(`   المجموع: ₪${itemTotal}`);

  return lines.join('\n');
}

export function generateWhatsAppMessage(
  items: CartItem[],
  total: number,
  checkout: CheckoutDetails
): string {
  const itemsText = items.map((item, i) => formatItem(item, i)).join('\n\n');

  const lines = [
    '🍪 *طلب جديد — بيتي بيكري*',
    '',
    `👤 *الاسم:* ${checkout.fullName}`,
    `🚚 *توصيل:* ${checkout.needsDelivery ? 'نعم' : 'لا'}`,
  ];

  if (checkout.needsDelivery && checkout.deliveryArea) {
    lines.push(`📍 *المنطقة:* ${checkout.deliveryArea}`);
  }

  if (checkout.orderNote) {
    lines.push(`📝 *ملاحظة:* ${checkout.orderNote}`);
  }

  lines.push('', '--- *المنتجات* ---', '', itemsText, '', `💰 *المجموع الكلي: ₪${total}*`);

  return lines.join('\n');
}

export function getWhatsAppUrl(message: string, phone = WHATSAPP_NUMBER): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${encoded}`;
}
