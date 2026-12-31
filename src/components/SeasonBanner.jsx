import React from 'react';
import { useSeason } from '../context/SeasonContext';
import { Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';

export default function SeasonBanner({ onFilterActivity }) {
  const { isWinter, seasonData } = useSeason();

  return (
    <div className="py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`relative rounded-3xl p-6 sm:p-8 overflow-hidden border shadow-lg transition-all duration-500 ${
            isWinter
              ? 'bg-gradient-to-r from-slate-900 via-sky-950 to-slate-900 border-sky-800/50 text-white'
              : 'bg-gradient-to-r from-teal-900 via-emerald-900 to-teal-950 border-emerald-800/50 text-white'
          }`}
        >
          {/* Background Glow Strictly Clipped */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div
              className={`absolute -right-10 -bottom-10 w-72 h-72 rounded-full blur-3xl opacity-20 ${
                isWinter ? 'bg-sky-400' : 'bg-amber-300'
              }`}
            />
          </div>

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-xl">
              <div className="flex items-center gap-2 mb-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                <Sparkles className="w-4 h-4" />
                <span>Bu Mevsim Tunceli’de Ne Yapılır?</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight mb-2">
                {seasonData.tagline}
              </h3>
              <p className="text-xs sm:text-sm text-slate-200/90 leading-relaxed">
                Seçili mevsime özel en popüler aktivite ve rotalar:
              </p>
            </div>

            {/* List of Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 flex-1 lg:max-w-2xl text-xs sm:text-sm">
              {seasonData.activitiesHighlight.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2 bg-white/10 backdrop-blur-md px-3.5 py-2.5 rounded-xl border border-white/10"
                >
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      isWinter ? 'text-sky-300' : 'text-emerald-300'
                    }`}
                  />
                  <span className="leading-snug">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
