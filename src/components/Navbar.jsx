import React from 'react';
import { useSeason } from '../context/SeasonContext';
import { useUser } from '../context/UserContext';
import {
  Sun,
  Snowflake,
  Bookmark,
  PlusCircle,
  Compass,
  Map as MapIcon,
  List,
  Heart,
  User,
} from 'lucide-react';

export default function Navbar({
  favoritesCount,
  onOpenFavorites,
  onOpenAddPlace,
  onOpenProfile,
  viewMode,
  setViewMode,
}) {
  const { season, toggleSeason, isWinter, seasonData } = useSeason();
  const { profile, likes } = useUser();

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 backdrop-blur-md border-b w-full overflow-hidden ${
        isWinter
          ? 'bg-slate-900/90 border-slate-800 text-slate-100'
          : 'bg-white/90 border-slate-200 text-slate-800'
      }`}
    >
      <div className="w-full max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-20 gap-1.5 sm:gap-2">
          
          {/* Logo */}
          <div
            className="flex items-center gap-1.5 sm:gap-3 cursor-pointer select-none shrink-0"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div
              className={`w-8 h-8 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-md transition-transform hover:scale-105 shrink-0 ${
                isWinter
                  ? 'bg-gradient-to-tr from-sky-600 to-indigo-500 text-white shadow-sky-500/20'
                  : 'bg-gradient-to-tr from-emerald-600 to-teal-500 text-white shadow-emerald-500/20'
              }`}
            >
              <Compass className="w-4 h-4 sm:w-7 sm:h-7 animate-pulse" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1 sm:gap-1.5">
                <span className="font-black text-sm sm:text-2xl tracking-tight leading-none">
                  TUNCELİ
                </span>
                <span
                  className={`hidden sm:inline-block text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                    isWinter
                      ? 'bg-sky-500/20 text-sky-300 border border-sky-400/30'
                      : 'bg-emerald-500/20 text-emerald-700 border border-emerald-400/30'
                  }`}
                >
                  Dersim
                </span>
              </div>
              <p
                className={`text-[10px] sm:text-xs font-medium tracking-wide hidden md:block truncate ${
                  isWinter ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                Avucunun İçinde • Merkez & Doğa Rehberi
              </p>
            </div>
          </div>

          {/* Actions Bar */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            
            {/* Season Switcher */}
            <button
              onClick={toggleSeason}
              type="button"
              className={`flex items-center gap-1 p-1.5 sm:px-3 sm:py-2 rounded-xl sm:rounded-full font-semibold text-xs transition-all duration-200 border shadow-sm active:scale-95 shrink-0 ${
                isWinter
                  ? 'bg-slate-800 text-sky-300 border-sky-500/40 hover:bg-slate-750'
                  : 'bg-amber-50 text-amber-900 border-amber-300 hover:bg-amber-100/80'
              }`}
              title="Mevsimi Değiştir (Yaz / Kış)"
            >
              <span className="text-base leading-none">{seasonData.emoji}</span>
              <span className="hidden md:inline font-bold">
                {isWinter ? 'Kış Modu' : 'Yaz Modu'}
              </span>
              <div
                className={`hidden sm:flex w-4 h-4 sm:w-5 sm:h-5 rounded-full items-center justify-center ${
                  isWinter ? 'bg-sky-500 text-white' : 'bg-amber-500 text-white'
                }`}
              >
                {isWinter ? <Snowflake className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> : <Sun className="w-2.5 h-2.5 sm:w-3 sm:h-3" />}
              </div>
            </button>

            {/* List / Map Switcher */}
            <div
              className={`flex items-center p-0.5 sm:p-1 rounded-xl border shrink-0 ${
                isWinter
                  ? 'bg-slate-800/80 border-slate-700'
                  : 'bg-slate-100 border-slate-200'
              }`}
            >
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`flex items-center gap-1 p-1 sm:px-2.5 sm:py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  viewMode === 'grid'
                    ? isWinter
                      ? 'bg-sky-600 text-white shadow-sm'
                      : 'bg-white text-slate-900 shadow-sm'
                    : isWinter
                    ? 'text-slate-400 hover:text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Kart Liste Görünümü"
              >
                <List className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span className="hidden lg:inline">Liste</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('map')}
                className={`flex items-center gap-1 p-1 sm:px-2.5 sm:py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  viewMode === 'map'
                    ? isWinter
                      ? 'bg-sky-600 text-white shadow-sm'
                      : 'bg-white text-slate-900 shadow-sm'
                    : isWinter
                    ? 'text-slate-400 hover:text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="İnteraktif Harita Görünümü"
              >
                <MapIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span className="hidden lg:inline">Harita</span>
              </button>
            </div>

            {/* My Route / Favorites Drawer Button */}
            <button
              onClick={onOpenFavorites}
              type="button"
              className={`relative flex items-center gap-1 p-1.5 sm:px-3 sm:py-2 rounded-xl font-medium text-xs transition-all border shrink-0 ${
                isWinter
                  ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-200'
              }`}
              title="Benim Tunceli Rotam (Kaydedilenler)"
            >
              <Bookmark className="w-4 h-4 text-amber-500 fill-amber-500" />
              <span className="hidden md:inline">Rotam</span>
              {favoritesCount > 0 && (
                <span className="inline-flex items-center justify-center w-4 h-4 sm:w-5 sm:h-5 text-[9px] sm:text-[10px] font-bold text-white bg-rose-500 rounded-full">
                  {favoritesCount}
                </span>
              )}
            </button>

            {/* User Profile Button */}
            <button
              onClick={onOpenProfile}
              type="button"
              className={`flex items-center gap-1 p-1 sm:px-2.5 sm:py-2 rounded-xl text-xs font-semibold transition-all border shrink-0 ${
                isWinter
                  ? 'bg-slate-800 hover:bg-slate-750 text-slate-200 border-slate-700'
                  : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-200'
              }`}
              title="Profilim & Beğendiklerim"
            >
              <span className="text-base sm:text-lg select-none leading-none">{profile.avatar}</span>
              <span className="hidden xl:inline max-w-[100px] truncate">{profile.name}</span>
              {likes.length > 0 && (
                <span className="hidden sm:inline-flex items-center gap-0.5 text-[10px] font-bold text-rose-500 bg-rose-500/10 px-1.5 py-0.5 rounded-md">
                  <Heart className="w-2.5 h-2.5 fill-rose-500" />
                  {likes.length}
                </span>
              )}
            </button>

            {/* Add Place Button */}
            <button
              onClick={onOpenAddPlace}
              type="button"
              className={`hidden md:flex items-center gap-1.5 px-3 py-2 rounded-xl font-semibold text-xs tracking-wide transition-all shadow-sm shrink-0 ${
                isWinter
                  ? 'bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 border border-sky-400/40'
                  : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-300'
              }`}
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Mekan Ekle</span>
            </button>

          </div>

        </div>
      </div>
    </header>
  );
}
