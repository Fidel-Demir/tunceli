import React from 'react';
import { useSeason } from '../context/SeasonContext';
import PlaceImage from './PlaceImage';
import {
  Search,
  Sparkles,
  MapPin,
  Thermometer,
  Compass,
  ArrowRight,
  ShieldCheck,
  Coffee,
  Fish,
  Snowflake,
} from 'lucide-react';

export default function HeroBanner({
  searchQuery,
  setSearchQuery,
  dailySpot,
  onSelectPlace,
}) {
  const { isWinter, seasonData } = useSeason();

  return (
    <div className="relative overflow-hidden transition-all duration-700 w-full max-w-full">
      {/* Background Decor & Strictly Clipped Blur Circles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${
            isWinter
              ? 'bg-gradient-to-br from-slate-950 via-slate-900 to-sky-950'
              : 'bg-gradient-to-br from-emerald-950 via-teal-900 to-cyan-950'
          }`}
        />

        {/* Decorative Blur Circles */}
        <div
          className={`absolute -top-24 -left-20 w-96 h-96 rounded-full blur-3xl opacity-30 ${
            isWinter ? 'bg-sky-500' : 'bg-emerald-500'
          }`}
        />
        <div
          className={`absolute -bottom-24 -right-20 w-96 h-96 rounded-full blur-3xl opacity-20 ${
            isWinter ? 'bg-indigo-500' : 'bg-amber-400'
          }`}
        />
      </div>

      {/* Content Container */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 text-white">
        
        {/* Top Badges */}
        <div className="flex flex-wrap items-center gap-2.5 mb-6">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md border ${
              isWinter
                ? 'bg-sky-500/20 text-sky-200 border-sky-400/30'
                : 'bg-emerald-500/20 text-emerald-200 border-emerald-400/30'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Tunceli Şehir ve Yaşam Rehberi
          </span>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-white/10 backdrop-blur-md text-white/90 border border-white/15">
            <Thermometer className="w-3.5 h-3.5" />
            {seasonData.tempRange}
          </span>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-white/10 backdrop-blur-md text-white/90 border border-white/15">
            <ShieldCheck className="w-3.5 h-3.5" />
            Yerel ve Doğrulanmış Mekanlar
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Main Title & Search */}
          <div className="lg:col-span-7">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] mb-4">
              {isWinter ? (
                <>
                  Karlı Munzur’un Koynunda, <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-indigo-200 to-cyan-300">
                    Tüm Tunceli Avucunda.
                  </span>
                </>
              ) : (
                <>
                  Munzur’un Serin Sularında, <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-200 to-amber-200">
                    Tüm Tunceli Avucunda.
                  </span>
                </>
              )}
            </h1>

            <p className="text-sm sm:text-base text-slate-200/90 max-w-2xl mb-8 leading-relaxed">
              {seasonData.description} İster sıcak bir dağ çayı, ister nefis bir Munzur alabalığı, ister sakin bir kitap kafe... Aradığın her an bir tık uzağında.
            </p>

            {/* Instant Search Bar */}
            <div className="relative max-w-xl">
              <div className="relative flex items-center">
                <Search className="absolute left-4 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Mekan, yemek (Babuko, Alabalık, Tatlı), vadi veya kafe ara..."
                  className="w-full pl-12 pr-28 py-4 rounded-2xl bg-white/15 backdrop-blur-xl border border-white/25 text-white placeholder-slate-300 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-white/40 focus:bg-white/20 transition-all shadow-xl"
                />
                {searchQuery ? (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 px-3 py-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-xs font-semibold text-white transition-colors"
                  >
                    Temizle
                  </button>
                ) : (
                  <span className="absolute right-3 hidden sm:inline-flex items-center text-xs text-slate-300 font-medium px-2 py-1 bg-white/10 rounded-lg">
                    Anlık Keşfet
                  </span>
                )}
              </div>
            </div>

            {/* Season Notice */}
            <div className="mt-4 flex items-center gap-2 text-xs text-slate-300/90 max-w-xl">
              <span className="shrink-0">{isWinter ? '❄️' : '☀️'}</span>
              <span>{seasonData.heroNotice}</span>
            </div>
          </div>

          {/* Daily Pick / Featured Spot Card */}
          {dailySpot && (
            <div className="lg:col-span-5">
              <div
                onClick={() => onSelectPlace(dailySpot)}
                className={`group cursor-pointer relative rounded-3xl p-5 backdrop-blur-xl border transition-all duration-300 transform hover:-translate-y-1 shadow-2xl ${
                  isWinter
                    ? 'bg-slate-900/70 border-sky-500/30 hover:border-sky-400/60 shadow-sky-950/50'
                    : 'bg-emerald-950/60 border-teal-500/30 hover:border-teal-400/60 shadow-teal-950/50'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs uppercase font-bold tracking-wider px-2.5 py-1 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30 flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      Günün {isWinter ? 'Kış' : 'Yaz'} Tavsiyesi
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-slate-300">
                    {dailySpot.reviewsCount > 0 ? `★ ${dailySpot.rating} (${dailySpot.reviewsCount})` : '★ Yeni Keşif'}
                  </span>
                </div>

                <div className="relative h-44 rounded-2xl overflow-hidden mb-3.5">
                  <PlaceImage
                    src={dailySpot.image}
                    alt={dailySpot.name}
                    category={dailySpot.category}
                    name={dailySpot.name}
                    className="transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <h3 className="font-bold text-lg leading-tight mb-0.5 group-hover:text-amber-300 transition-colors">
                      {dailySpot.name}
                    </h3>
                    <p className="text-xs text-slate-300 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-red-400" />
                      {dailySpot.address}
                    </p>
                  </div>
                </div>

                <div className="text-xs text-slate-300 line-clamp-2 mb-3">
                  {isWinter ? dailySpot.winterTip : dailySpot.summerTip}
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs font-semibold">
                  <span className="text-amber-300">
                    Öne Çıkan: {dailySpot.mustTry}
                  </span>
                  <span className="flex items-center gap-1 text-white group-hover:translate-x-1 transition-transform">
                    İncele <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
