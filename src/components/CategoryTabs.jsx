import React from 'react';
import { useSeason } from '../context/SeasonContext';
import { CATEGORIES } from '../data/categories';
import {
  Compass,
  Landmark,
  Coffee,
  UtensilsCrossed,
  IceCream,
  Trees,
  MountainSnow,
  Waves,
  Store,
} from 'lucide-react';

const ICON_MAP = {
  Compass,
  Landmark,
  Coffee,
  UtensilsCrossed,
  IceCream,
  Trees,
  MountainSnow,
  Waves,
  Store,
};

export default function CategoryTabs({
  selectedCategory,
  onSelectCategory,
  categoryCounts,
}) {
  const { isWinter } = useSeason();

  return (
    <div className="py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
          {CATEGORIES.map((cat) => {
            const Icon = ICON_MAP[cat.icon] || Compass;
            const isSelected = selectedCategory === cat.id;
            const count = categoryCounts[cat.id] ?? 0;

            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                type="button"
                className={`shrink-0 flex items-center gap-2.5 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all border ${
                  isSelected
                    ? isWinter
                      ? 'bg-slate-900 text-sky-400 border-sky-500/50 shadow-md ring-1 ring-sky-500/30'
                      : 'bg-slate-900 text-emerald-400 border-emerald-500/50 shadow-md ring-1 ring-emerald-500/30'
                    : isWinter
                    ? 'bg-slate-800/60 hover:bg-slate-800 text-slate-300 border-slate-700/80'
                    : 'bg-white hover:bg-slate-50 text-slate-600 border-slate-200'
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${
                    isSelected
                      ? isWinter
                        ? 'text-sky-400'
                        : 'text-emerald-400'
                      : 'text-slate-400'
                  }`}
                />
                <span>{cat.label}</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                    isSelected
                      ? isWinter
                        ? 'bg-sky-500/20 text-sky-300'
                        : 'bg-emerald-500/20 text-emerald-300'
                      : isWinter
                      ? 'bg-slate-700/60 text-slate-400'
                      : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
