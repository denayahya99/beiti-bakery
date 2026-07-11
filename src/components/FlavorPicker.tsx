'use client';

import { DEFAULT_FLAVOR_ID, FLAVORS, FlavorId } from '@/data/products';
import { ChevronDown } from 'lucide-react';

interface FlavorPickerProps {
  pieceCount: number;
  flavors: FlavorId[];
  onChange: (index: number, flavorId: FlavorId) => void;
}

export default function FlavorPicker({ pieceCount, flavors, onChange }: FlavorPickerProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-primary">
        اختر نكهة لكل قطعة ({pieceCount})
      </h3>

      <div className="space-y-3">
        {Array.from({ length: pieceCount }).map((_, index) => (
          <div key={index} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <label className="text-sm sm:text-base font-bold text-primary sm:w-16 shrink-0">
              قطعة {index + 1}
            </label>
            <div className="relative flex-1">
              <select
                value={flavors[index] ?? DEFAULT_FLAVOR_ID}
                onChange={(e) => onChange(index, e.target.value as FlavorId)}
                className="w-full appearance-none bg-white border-2 border-border rounded-2xl px-5 py-3.5 text-primary font-medium focus:outline-none focus:border-secondary transition-colors cursor-pointer"
              >
                {FLAVORS.map((flavor) => (
                  <option key={flavor.id} value={flavor.id}>
                    {flavor.nameAr}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-muted pointer-events-none"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
