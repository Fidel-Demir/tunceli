import React from 'react';
import { useSeason } from '../context/SeasonContext';
import PlaceImage from './PlaceImage';
import {
  X,
  Bookmark,
  Trash2,
  Share2,
  Navigation,
  MapPin,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

export default function FavoritesDrawer({
  isOpen,
  onClose,
  favorites,
  allPlaces,
  onToggleFavorite,
  onClearFavorites,
  onSelectPlace,
}) {
  const { isWinter } = useSeason();

  if (!isOpen) return null;

  const favoritePlaces = allPlaces.filter((p) => favorites.includes(p.id));

  const handleShareRoute = () => {
    if (favoritePlaces.length === 0) return;

    const listText = favoritePlaces
      .map((p, idx) => `${idx + 1}. ${p.name} (${p.address}) - Öne Çıkan: ${p.mustTry}`)
      .join('\n');

    const fullMessage = `🗺️ Benim Tunceli Gezi Rotam:\n\n${listText}\n\nTunceli Avucunun İçinde Rehberi ile hazırlandı!`;

    if (navigator.share) {
      navigator
        .share({
          title: 'Benim Tunceli Rotam',
          text: fullMessage,
        })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(fullMessage);
      alert('Tunceli gezi rotanız panoya kopyalandı! Arkadaşlarınızla paylaşabilirsiniz.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div
          className={`w-screen max-w-md shadow-2xl border-l flex flex-col transition-colors ${
            isWinter
              ? 'bg-slate-900 border-slate-800 text-slate-100'
              : 'bg-white border-slate-200 text-slate-800'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div
            className={`p-5 border-b flex items-center justify-between ${
              isWinter ? 'border-slate-800' : 'border-slate-200'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-amber-500 text-white shadow-md">
                <Bookmark className="w-5 h-5 fill-white" />
              </div>
              <div>
                <h3 className="font-bold text-lg leading-tight">Benim Tunceli Rotam</h3>
                <p className="text-xs text-slate-400">
                  {favoritePlaces.length} durak kaydedildi
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              type="button"
              className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* List Content */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {favoritePlaces.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-400">
                <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-4 text-2xl">
                  🧭
                </div>
                <h4 className="font-bold text-base text-slate-700 dark:text-slate-200 mb-1">
                  Henüz bir yer eklemediniz
                </h4>
                <p className="text-xs max-w-xs leading-relaxed">
                  Mekan kartlarındaki yer imi (bookmark) ikonuna tıklayarak kendi kişisel Tunceli rotanızı oluşturabilirsiniz.
                </p>
              </div>
            ) : (
              favoritePlaces.map((place, index) => (
                <div
                  key={place.id}
                  className={`group relative rounded-2xl p-3 border transition-all flex gap-3.5 items-center ${
                    isWinter
                      ? 'bg-slate-800/60 border-slate-700 hover:border-sky-500/50'
                      : 'bg-slate-50 border-slate-200 hover:border-teal-500/50'
                  }`}
                >
                  {/* Number Badge */}
                  <div className="w-6 h-6 rounded-full bg-amber-500 text-white flex items-center justify-center text-xs font-bold shrink-0">
                    {index + 1}
                  </div>

                  {/* Thumbnail */}
                  <div
                    className="w-16 h-16 rounded-xl overflow-hidden shrink-0 cursor-pointer"
                    onClick={() => {
                      onClose();
                      onSelectPlace(place);
                    }}
                  >
                    <PlaceImage
                      src={place.image}
                      alt={place.name}
                      category={place.category}
                      name={place.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Details */}
                  <div
                    className="flex-1 min-w-0 cursor-pointer"
                    onClick={() => {
                      onClose();
                      onSelectPlace(place);
                    }}
                  >
                    <h5 className="font-bold text-sm leading-tight truncate group-hover:text-teal-600 dark:group-hover:text-sky-400">
                      {place.name}
                    </h5>
                    <p className="text-xs text-slate-400 truncate mb-1">
                      {place.address}
                    </p>
                    <span className="text-[11px] font-semibold text-amber-500 truncate block">
                      ✨ {place.mustTry}
                    </span>
                  </div>

                  {/* Remove Button */}
                  <button
                    type="button"
                    onClick={() => onToggleFavorite(place.id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition-colors"
                    title="Rotadan Kaldır"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Footer Actions */}
          {favoritePlaces.length > 0 && (
            <div
              className={`p-5 border-t space-y-2.5 ${
                isWinter ? 'border-slate-800 bg-slate-950' : 'border-slate-200 bg-slate-50'
              }`}
            >
              <button
                type="button"
                onClick={handleShareRoute}
                className="w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white flex items-center justify-center gap-2 shadow-lg shadow-teal-600/20 transition-all"
              >
                <Share2 className="w-4 h-4" />
                <span>Rotayı Paylaş & Kopyala</span>
              </button>

              <button
                type="button"
                onClick={onClearFavorites}
                className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-rose-500 hover:bg-rose-500/10 transition-colors"
              >
                Tüm Rotayı Temizle
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
