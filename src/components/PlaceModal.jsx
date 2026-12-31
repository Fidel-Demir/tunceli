import React, { useState, useEffect } from 'react';
import { useSeason } from '../context/SeasonContext';
import { useUser } from '../context/UserContext';
import PlaceImage from './PlaceImage';
import {
  X,
  MapPin,
  Star,
  Bookmark,
  Navigation,
  Phone,
  Clock,
  Sparkles,
  Sun,
  Snowflake,
  Share2,
  Heart,
  MessageSquare,
  Send,
  Map as MapIcon,
} from 'lucide-react';

export default function PlaceModal({
  place,
  onClose,
  isFavorite,
  onToggleFavorite,
  onLocateOnMap,
}) {
  const { isWinter } = useSeason();
  const { isPlaceLiked, toggleLike, getPlaceReviews, addReview, profile } = useUser();

  const [activeTab, setActiveTab] = useState('details'); // 'details' | 'reviews'
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [submittedReview, setSubmittedReview] = useState(false);

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!place) return null;

  const isLiked = isPlaceLiked(place.id);
  const currentLikeCount = (place.likeCount || 0) + (isLiked ? 1 : 0);
  const placeReviews = getPlaceReviews(place.id);

  const avgRating =
    placeReviews.length > 0
      ? (placeReviews.reduce((acc, r) => acc + r.rating, 0) / placeReviews.length).toFixed(1)
      : null;

  const handleShare = () => {
    const shareText = `${place.name} - Tunceli Rehberi\n${place.address}\nÖne Çıkan: ${place.mustTry}`;
    if (navigator.share) {
      navigator
        .share({
          title: place.name + ' - Tunceli Rehberi',
          text: shareText,
          url: window.location.href,
        })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(shareText);
      alert('Mekan bilgisi panoya kopyalandı!');
    }
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    addReview(place.id, {
      rating: newRating,
      text: newComment.trim(),
    });

    setNewComment('');
    setSubmittedReview(true);
    setTimeout(() => setSubmittedReview(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto bg-black/70 backdrop-blur-sm animate-fadeIn">
      {/* Modal Container */}
      <div
        className={`relative w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl border my-8 transition-colors ${
          isWinter
            ? 'bg-slate-900 text-slate-100 border-slate-700'
            : 'bg-white text-slate-800 border-slate-200'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Image */}
        <div className="relative h-64 sm:h-72 w-full bg-slate-900">
          <PlaceImage
            src={place.image}
            alt={place.name}
            category={place.category}
            name={place.name}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

          {/* Close Button */}
          <button
            onClick={onClose}
            type="button"
            className="absolute top-4 right-4 p-2.5 rounded-full bg-black/50 hover:bg-black/80 text-white backdrop-blur-md transition-colors"
            title="Kapat"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Top Badges */}
          <div className="absolute top-4 left-4 flex flex-wrap gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500 text-white shadow-md flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-white" />
              {avgRating ? `${avgRating} (${placeReviews.length} Değerlendirme)` : 'Yeni Mekan'}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-black/60 text-white/90 backdrop-blur-md border border-white/20">
              {place.priceRange}
            </span>
          </div>

          {/* Title and Action Quick-Pill on image */}
          <div className="absolute bottom-4 left-4 right-4 text-white flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-1">
                {place.name}
              </h2>
              <div className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-300">
                <MapPin className="w-4 h-4 text-rose-400 shrink-0" />
                <span className="truncate">{place.address}</span>
              </div>
            </div>

            {/* Like button on hero */}
            <button
              type="button"
              onClick={() => toggleLike(place.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold backdrop-blur-md transition-transform active:scale-90 ${
                isLiked
                  ? 'bg-rose-500 text-white shadow-lg'
                  : 'bg-black/40 hover:bg-black/60 text-white border border-white/20'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-white' : ''}`} />
              <span>{currentLikeCount}</span>
            </button>
          </div>
        </div>

        {/* Modal Tab Headers */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 px-6 pt-3 gap-6 text-xs sm:text-sm font-bold">
          <button
            type="button"
            onClick={() => setActiveTab('details')}
            className={`pb-2.5 border-b-2 transition-colors ${
              activeTab === 'details'
                ? isWinter
                  ? 'border-sky-500 text-sky-400'
                  : 'border-teal-600 text-teal-600'
                : 'border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
            }`}
          >
            Mekan Bilgileri
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('reviews')}
            className={`pb-2.5 border-b-2 flex items-center gap-1.5 transition-colors ${
              activeTab === 'reviews'
                ? isWinter
                  ? 'border-sky-500 text-sky-400'
                  : 'border-teal-600 text-teal-600'
                : 'border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>Yorumlar & Değerlendirmeler ({placeReviews.length})</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 max-h-[55vh] overflow-y-auto space-y-6">
          
          {activeTab === 'details' ? (
            <>
              {/* Quick Info Grid (Hours, Phone) */}
              <div
                className={`grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 rounded-2xl border text-xs sm:text-sm ${
                  isWinter
                    ? 'bg-slate-800/60 border-slate-700 text-slate-300'
                    : 'bg-slate-50 border-slate-200/80 text-slate-600'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-amber-500 shrink-0" />
                  <div>
                    <span className="font-semibold block text-slate-900 dark:text-slate-100">
                      Çalışma Saatleri
                    </span>
                    <span>{place.openingHours}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-teal-500 shrink-0" />
                  <div>
                    <span className="font-semibold block text-slate-900 dark:text-slate-100">
                      İletişim
                    </span>
                    <span>{place.phone}</span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <h4 className="text-xs uppercase tracking-wider font-bold text-slate-400 mb-1.5">
                  Mekan Hakkında
                </h4>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {place.description}
                </p>
              </div>

              {/* Must Try Banner */}
              <div
                className={`p-4 rounded-2xl border flex items-start gap-3 ${
                  isWinter
                    ? 'bg-amber-950/30 border-amber-800/40 text-amber-200'
                    : 'bg-amber-50 border-amber-200 text-amber-900'
                }`}
              >
                <Sparkles className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block text-sm mb-0.5">
                    Mutlaka Deneyin / Öne Çıkan:
                  </span>
                  <span className="text-xs sm:text-sm">{place.mustTry}</span>
                </div>
              </div>

              {/* Dual Season Comparison: Summer vs Winter */}
              <div>
                <h4 className="text-xs uppercase tracking-wider font-bold text-slate-400 mb-2.5">
                  Mevsimsel Deneyim İpuçları
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Summer Tip */}
                  <div
                    className={`p-4 rounded-2xl border ${
                      isWinter
                        ? 'bg-slate-800/40 border-slate-700 text-slate-300'
                        : 'bg-emerald-50/70 border-emerald-200 text-emerald-900'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-bold text-xs text-emerald-600 dark:text-emerald-400 mb-1.5">
                      <Sun className="w-4 h-4 text-amber-500" />
                      <span>Yazın Bu Mekan</span>
                    </div>
                    <p className="text-xs leading-relaxed">{place.summerTip}</p>
                  </div>

                  {/* Winter Tip */}
                  <div
                    className={`p-4 rounded-2xl border ${
                      isWinter
                        ? 'bg-sky-950/40 border-sky-800/50 text-sky-200'
                        : 'bg-sky-50/70 border-sky-200 text-sky-900'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-bold text-xs text-sky-600 dark:text-sky-300 mb-1.5">
                      <Snowflake className="w-4 h-4 text-sky-400" />
                      <span>Kışın Bu Mekan</span>
                    </div>
                    <p className="text-xs leading-relaxed">{place.winterTip}</p>
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div>
                <div className="flex flex-wrap gap-1.5">
                  {place.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className={`text-xs px-2.5 py-1 rounded-xl font-medium ${
                        isWinter
                          ? 'bg-slate-800 text-slate-300 border border-slate-700'
                          : 'bg-slate-100 text-slate-600 border border-slate-200'
                      }`}
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </>
          ) : (
            /* REVIEWS TAB */
            <div className="space-y-6">
              {/* Add Review Form */}
              <form
                onSubmit={handleReviewSubmit}
                className={`p-4 rounded-2xl border ${
                  isWinter
                    ? 'bg-slate-800/60 border-slate-700'
                    : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{profile.avatar}</span>
                    <div>
                      <span className="text-xs font-bold block">{profile.name}</span>
                      <span className="text-[10px] text-slate-400">İlk değerlendirmeyi sen yap!</span>
                    </div>
                  </div>

                  {/* Star rating selector */}
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewRating(star)}
                        className="text-lg focus:outline-none"
                      >
                        <Star
                          className={`w-4 h-4 ${
                            star <= newRating
                              ? 'text-amber-400 fill-amber-400'
                              : 'text-slate-300 dark:text-slate-600'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <textarea
                    rows={2}
                    required
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Bu dükkan / mekan hakkında tavsiyelerin neler? Ne zaman gidilmeli, ne yenmeli?"
                    className="w-full p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs sm:text-sm focus:ring-2 focus:ring-teal-500 outline-none resize-none"
                  />
                  <button
                    type="submit"
                    className="absolute right-2 bottom-3 px-3 py-1.5 rounded-lg font-bold text-xs bg-teal-600 hover:bg-teal-500 text-white flex items-center gap-1 shadow-sm transition-all"
                  >
                    <Send className="w-3 h-3" />
                    <span>Gönder</span>
                  </button>
                </div>

                {submittedReview && (
                  <p className="text-xs text-emerald-500 font-bold mt-2 animate-fadeIn">
                    ✓ Yorumunuz paylaşıldı ve mekana eklendi!
                  </p>
                )}
              </form>

              {/* Reviews List */}
              <div className="space-y-3">
                <h4 className="text-xs uppercase font-bold tracking-wider text-slate-400">
                  Gerçek Ziyaretçi Değerlendirmeleri
                </h4>

                {placeReviews.length === 0 ? (
                  <div className="py-8 text-center text-slate-400 text-xs">
                    Bu mekan için henüz yorum yapılmamış. İlk değerlendiren sen ol!
                  </div>
                ) : (
                  placeReviews.map((rev) => (
                    <div
                      key={rev.id}
                      className={`p-3.5 rounded-2xl border ${
                        isWinter
                          ? 'bg-slate-800/40 border-slate-700/80'
                          : 'bg-white border-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center gap-2">
                          <span className="text-lg">{rev.avatar || '👤'}</span>
                          <div>
                            <span className="text-xs font-bold block">{rev.author}</span>
                            <span className="text-[10px] text-slate-400">{rev.date}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-0.5 text-amber-400">
                          {Array.from({ length: rev.rating }).map((_, i) => (
                            <Star key={i} className="w-3 h-3 fill-amber-400" />
                          ))}
                        </div>
                      </div>

                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed pl-7">
                        {rev.text}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

        </div>

        {/* Footer Actions */}
        <div
          className={`p-4 sm:p-5 border-t flex flex-wrap items-center justify-between gap-2.5 ${
            isWinter ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
          }`}
        >
          {/* Favorite Toggle */}
          <button
            type="button"
            onClick={() => onToggleFavorite(place.id)}
            className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all border ${
              isFavorite
                ? 'bg-amber-500 text-white border-amber-600 shadow-md'
                : isWinter
                ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
                : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-300'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isFavorite ? 'fill-white' : ''}`} />
            <span>{isFavorite ? 'Rotamda Ekli' : 'Rotama Ekle'}</span>
          </button>

          {/* Haritada Bul & Odaklan */}
          <button
            type="button"
            onClick={() => {
              onClose();
              onLocateOnMap(place);
            }}
            className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-teal-600/10 text-teal-600 dark:text-sky-400 dark:bg-sky-500/10 hover:bg-teal-600/20 transition-colors"
          >
            <MapIcon className="w-4 h-4" />
            <span>Haritada Bul</span>
          </button>

          {/* Share Button */}
          <button
            type="button"
            onClick={handleShare}
            className={`p-2.5 rounded-xl border transition-colors ${
              isWinter
                ? 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
                : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-300'
            }`}
            title="Paylaş / Kopyala"
          >
            <Share2 className="w-4 h-4" />
          </button>

          {/* Direct Navigation to exact GPS pin */}
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${place.lat},${place.lng}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-blue-600 hover:bg-blue-500 text-white shadow-md transition-all"
          >
            <Navigation className="w-4 h-4" />
            <span>Yol Tarifi</span>
          </a>
        </div>
      </div>
    </div>
  );
}
