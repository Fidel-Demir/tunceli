import React from 'react';
import { useSeason } from '../context/SeasonContext';
import { useUser } from '../context/UserContext';
import PlaceImage from './PlaceImage';
import {
  MapPin,
  Star,
  Bookmark,
  Sparkles,
  Navigation,
  Sun,
  Snowflake,
  Heart,
  Map as MapIcon,
} from 'lucide-react';

export default function PlaceCard({
  place,
  isFavorite,
  onToggleFavorite,
  onSelect,
  onLocateOnMap,
}) {
  const { isWinter } = useSeason();
  const { isPlaceLiked, toggleLike, getPlaceReviews } = useUser();

  const isLiked = isPlaceLiked(place.id);
  const currentLikeCount = (place.likeCount || 0) + (isLiked ? 1 : 0);
  const reviews = getPlaceReviews(place.id);
  const totalReviewsCount = reviews.length;

  // Calculate rating if there are real reviews, otherwise 0 / Yeni
  const avgRating =
    totalReviewsCount > 0
      ? (reviews.reduce((acc, r) => acc + r.rating, 0) / totalReviewsCount).toFixed(1)
      : null;

  // Pick tip based on season
  const currentTip = isWinter ? place.winterTip : place.summerTip;

  return (
    <div
      className={`group relative rounded-3xl overflow-hidden border transition-all duration-200 flex flex-col shadow-sm hover:shadow-lg hover:-translate-y-0.5 ${
        isWinter
          ? 'border-slate-800 bg-slate-900 text-slate-100 hover:border-sky-500/50'
          : 'border-slate-200/90 bg-white text-slate-800 hover:border-teal-500/50'
      }`}
    >
      {/* Image Container */}
      <div className="relative h-52 w-full overflow-hidden bg-slate-900">
        <PlaceImage
          src={place.image}
          alt={place.name}
          category={place.category}
          name={place.name}
          className="transition-transform duration-300 group-hover:scale-105"
        />
        
        {/* Subtle Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* Top Badges & Quick Actions */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          {/* Season & Scope Badge */}
          <div className="flex flex-wrap gap-1.5 pointer-events-auto">
            {place.category === 'dukkan' && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-600 text-white shadow-md">
                🏪 Yöresel Dükkan
              </span>
            )}
            {place.category === 'yuzme' && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-cyan-600 text-white shadow-md">
                🏊‍♂️ Yüzme Alanı
              </span>
            )}
            {place.seasonSuitability === 'winter_fav' && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-sky-500 text-white shadow-md">
                <Snowflake className="w-3 h-3" /> Kışın Özel
              </span>
            )}
            {place.seasonSuitability === 'summer_fav' && place.category !== 'yuzme' && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500 text-white shadow-md">
                <Sun className="w-3 h-3" /> Yazın Özel
              </span>
            )}
            {place.seasonSuitability === 'both' && place.category !== 'dukkan' && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-slate-900/80 text-white/90 shadow-md">
                🏔️ Dört Mevsim
              </span>
            )}
            {place.isNearCenter && (
              <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500 text-white">
                Merkeze Yakın
              </span>
            )}
          </div>

          {/* Top-Right: Like & Bookmark */}
          <div className="flex items-center gap-1.5 pointer-events-auto">
            {/* Like Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                toggleLike(place.id);
              }}
              className={`p-2 rounded-full backdrop-blur-md transition-transform active:scale-90 ${
                isLiked
                  ? 'bg-rose-500 text-white shadow-md'
                  : 'bg-black/40 hover:bg-black/60 text-white/90'
              }`}
              title={isLiked ? 'Beğeniyi Kaldır' : 'Beğen'}
            >
              <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-white' : ''}`} />
            </button>

            {/* Favorite Toggle Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavorite(place.id);
              }}
              className={`p-2 rounded-full backdrop-blur-md transition-transform active:scale-90 ${
                isFavorite
                  ? 'bg-amber-500 text-white shadow-md'
                  : 'bg-black/40 hover:bg-black/60 text-white/90'
              }`}
              title={isFavorite ? 'Rotamdan Çıkar' : 'Rotama Ekle'}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isFavorite ? 'fill-white' : ''}`} />
            </button>
          </div>
        </div>

        {/* Bottom Image Info: Price & Rating */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
          <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-black/50 backdrop-blur-sm border border-white/20">
            {place.priceRange}
          </span>
          <div className="flex items-center gap-2">
            {currentLikeCount > 0 && (
              <span className="flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-md bg-rose-600/90 text-white shadow-sm">
                <Heart className="w-3 h-3 fill-white" />
                <span>{currentLikeCount}</span>
              </span>
            )}

            <div className="flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-md text-white border border-white/20">
              <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
              <span>{avgRating ? `${avgRating} (${totalReviewsCount})` : 'Yeni Mekan'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex flex-col flex-1">
        {/* Title */}
        <h3
          onClick={() => onSelect(place)}
          className="font-bold text-lg leading-tight mb-1 cursor-pointer transition-colors group-hover:text-teal-600 dark:group-hover:text-sky-400"
        >
          {place.name}
        </h3>

        {/* Address */}
        <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 mb-3">
          <MapPin className="w-3.5 h-3.5 shrink-0 text-red-500" />
          <span className="truncate">{place.address}</span>
        </div>

        {/* Season Tip Box */}
        <div
          className={`p-3 rounded-2xl text-xs mb-3 border leading-relaxed ${
            isWinter
              ? 'bg-sky-950/40 border-sky-800/50 text-sky-200'
              : 'bg-emerald-50 border-emerald-200/80 text-emerald-900'
          }`}
        >
          <div className="flex items-center gap-1.5 font-bold mb-1">
            {isWinter ? <Snowflake className="w-3.5 h-3.5 text-sky-400" /> : <Sun className="w-3.5 h-3.5 text-amber-500" />}
            <span>{isWinter ? 'Kış Tavsiyesi:' : 'Yaz Tavsiyesi:'}</span>
          </div>
          <p className="line-clamp-2">{currentTip}</p>
        </div>

        {/* Must Try Highlight */}
        <div className="mb-4 text-xs font-medium text-amber-600 dark:text-amber-300 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">
            <strong>Öne Çıkan:</strong> {place.mustTry}
          </span>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-5">
          {place.tags.slice(0, 3).map((tag, idx) => (
            <span
              key={idx}
              className={`text-[11px] px-2 py-0.5 rounded-lg font-medium ${
                isWinter
                  ? 'bg-slate-800 text-slate-300 border border-slate-700'
                  : 'bg-slate-100 text-slate-600 border border-slate-200/60'
              }`}
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Actions Footer */}
        <div className="mt-auto pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-1.5">
          {/* Haritada Bul / Odaklan */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onLocateOnMap(place);
            }}
            className="flex items-center gap-1 text-xs font-semibold px-2.5 py-2 rounded-xl text-teal-600 dark:text-sky-400 hover:bg-teal-50 dark:hover:bg-slate-800 transition-colors"
            title="Harita üzerinde bu mekana git ve incele"
          >
            <MapIcon className="w-3.5 h-3.5" />
            <span>Haritada Bul</span>
          </button>

          {/* Direct Google Maps Direction */}
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${place.lat},${place.lng}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-xs font-semibold px-2.5 py-2 rounded-xl text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-slate-800 transition-colors"
            title="Google Haritalar ile yol tarifi"
          >
            <Navigation className="w-3.5 h-3.5" />
            <span>Yol Tarifi</span>
          </a>

          {/* Details modal trigger with comments icon */}
          <button
            type="button"
            onClick={() => onSelect(place)}
            className={`flex items-center gap-1 text-xs font-bold px-3 py-2 rounded-xl transition-all shadow-sm ${
              isWinter
                ? 'bg-sky-600 hover:bg-sky-500 text-white shadow-sky-600/30'
                : 'bg-teal-600 hover:bg-teal-500 text-white shadow-teal-600/30'
            }`}
          >
            <span>İncele</span>
          </button>
        </div>

      </div>
    </div>
  );
}
