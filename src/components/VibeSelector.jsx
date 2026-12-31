import React from 'react';
import { useSeason } from '../context/SeasonContext';
import { VIBES } from '../data/vibes';
import { Sparkles, HeartHandshake } from 'lucide-react';

export default function VibeSelector({ selectedVibe, onSelectVibe }) {
  const { season, isWinter } = useSeason();

  // Filter vibes based on season availability
  const visibleVibes = VIBES.filter(
    (vibe) => !vibe.onlySeason || vibe.onlySeason === season
  );

  return (
    <div className="py-6 border-b border-slate-200/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <span className="text-xl">✨</span>
            <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
              Canın Ne İstiyor? <span className="text-slate-400 font-normal text-sm sm:text-base">— Ruh Haline Göre Keşfet</span>
            </h2>
          </div>
          <span className="text-xs text-slate-500 hidden sm:inline">
            İster tatlı, ister oturmalık çay, ister Munzur kenarı...
          </span>
        </div>

        {/* Scrollable Horizontal Pill List */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-slate-300 no-scrollbar">
          {visibleVibes.map((vibe) => {
            const isSelected = selectedVibe === vibe.id;
            return (
              <button
                key={vibe.id}
                onClick={() => onSelectVibe(vibe.id)}
                type="button"
                className={`shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-200 transform active:scale-95 border shadow-sm ${
                  isSelected
                    ? isWinter
                      ? 'bg-sky-600 text-white border-sky-500 shadow-sky-500/25 scale-[1.02]'
                      : 'bg-emerald-600 text-white border-emerald-500 shadow-emerald-500/25 scale-[1.02]'
                    : isWinter
                    ? 'bg-slate-800/80 hover:bg-slate-750 text-slate-200 border-slate-700 hover:border-slate-600'
                    : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200/90 hover:border-slate-300'
                }`}
              >
                <span className="text-base">{vibe.emoji}</span>
                <span>{vibe.label}</span>
              </button>
            );
          })}
        </div>

      </div>
    </div>
  );
}
