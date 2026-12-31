import React, { useState } from 'react';
import { useSeason } from '../context/SeasonContext';
import { useUser, AVATAR_OPTIONS, BADGE_OPTIONS } from '../context/UserContext';
import PlaceImage from './PlaceImage';
import {
  X,
  User,
  Heart,
  MessageSquare,
  Bookmark,
  Award,
  Edit3,
  Check,
  Star,
  Trash2,
  Sparkles,
} from 'lucide-react';

export default function UserProfileModal({
  isOpen,
  onClose,
  allPlaces,
  favorites,
  onSelectPlace,
}) {
  const { isWinter } = useSeason();
  const { profile, updateProfile, likes, toggleLike, myReviews } = useUser();

  const [activeTab, setActiveTab] = useState('likes'); // 'likes' | 'reviews' | 'edit'

  // Edit form state
  const [name, setName] = useState(profile.name);
  const [avatar, setAvatar] = useState(profile.avatar);
  const [badge, setBadge] = useState(profile.badge);
  const [bio, setBio] = useState(profile.bio);
  const [saveSuccess, setSaveSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateProfile({ name, avatar, badge, bio });
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  const likedPlaces = allPlaces.filter((p) => likes.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div
        className={`relative w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl border my-8 transition-colors ${
          isWinter
            ? 'bg-slate-900 text-slate-100 border-slate-700'
            : 'bg-white text-slate-800 border-slate-200'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Unified Top Banner & Avatar Header */}
        <div
          className={`relative p-5 sm:p-6 border-b transition-colors ${
            isWinter
              ? 'bg-gradient-to-br from-slate-950 via-slate-900 to-sky-950 border-slate-800 text-white'
              : 'bg-gradient-to-br from-emerald-900 via-teal-800 to-cyan-950 border-teal-800 text-white'
          }`}
        >
          {/* Top Bar: Title Badge & Close Button */}
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs uppercase font-bold tracking-wider px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-white border border-white/20 flex items-center gap-1.5 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              Dersim Gezgin Profili
            </span>

            <button
              onClick={onClose}
              type="button"
              className="p-2 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-md transition-colors"
              title="Kapat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* User Profile Info Row (100% visible avatar, no overlap glitch) */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              {/* Avatar Box */}
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-amber-400 to-orange-500 p-1 shadow-2xl flex items-center justify-center text-3xl sm:text-4xl border-2 border-white/40 shrink-0 select-none">
                {profile.avatar}
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white leading-tight">
                    {profile.name}
                  </h2>
                  <span
                    className={`text-[10px] sm:text-xs px-2.5 py-0.5 rounded-full font-bold shadow-sm ${
                      isWinter
                        ? 'bg-sky-500/30 text-sky-200 border border-sky-400/40'
                        : 'bg-emerald-500/30 text-emerald-100 border border-emerald-400/40'
                    }`}
                  >
                    {profile.badge}
                  </span>
                </div>
                <p className="text-xs text-slate-200/90 line-clamp-1 mt-1">
                  {profile.bio}
                </p>
              </div>
            </div>

            <button
              onClick={() => setActiveTab('edit')}
              type="button"
              className="self-start sm:self-auto flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white/20 hover:bg-white/30 text-white border border-white/30 transition-all backdrop-blur-sm shadow-sm"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Profili Düzenle</span>
            </button>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="px-5 sm:px-8 py-3">
          <div
            className={`grid grid-cols-3 gap-2 p-3 rounded-2xl border text-center ${
              isWinter
                ? 'bg-slate-800/60 border-slate-700/80'
                : 'bg-slate-50 border-slate-200'
            }`}
          >
            <div>
              <span className="block text-base sm:text-lg font-black text-rose-500">
                {likes.length}
              </span>
              <span className="text-[11px] text-slate-400 font-medium">Beğenilen</span>
            </div>
            <div className="border-x border-slate-200 dark:border-slate-700">
              <span className="block text-base sm:text-lg font-black text-amber-500">
                {favorites.length}
              </span>
              <span className="text-[11px] text-slate-400 font-medium">Rotada</span>
            </div>
            <div>
              <span className="block text-base sm:text-lg font-black text-teal-500">
                {myReviews.length}
              </span>
              <span className="text-[11px] text-slate-400 font-medium">Yorum</span>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="px-6 sm:px-8 flex border-b border-slate-200 dark:border-slate-800 gap-4">
          <button
            type="button"
            onClick={() => setActiveTab('likes')}
            className={`pb-3 text-xs sm:text-sm font-bold flex items-center gap-1.5 border-b-2 transition-all ${
              activeTab === 'likes'
                ? 'border-rose-500 text-rose-500'
                : 'border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
            }`}
          >
            <Heart className="w-4 h-4 fill-current" />
            <span>Beğendiklerim ({likedPlaces.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('reviews')}
            className={`pb-3 text-xs sm:text-sm font-bold flex items-center gap-1.5 border-b-2 transition-all ${
              activeTab === 'reviews'
                ? 'border-teal-500 text-teal-500'
                : 'border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>Yorumlarım ({myReviews.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('edit')}
            className={`pb-3 text-xs sm:text-sm font-bold flex items-center gap-1.5 border-b-2 transition-all ${
              activeTab === 'edit'
                ? 'border-amber-500 text-amber-500'
                : 'border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
            }`}
          >
            <Edit3 className="w-4 h-4" />
            <span>Ayarlar</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6 sm:p-8 max-h-[50vh] overflow-y-auto">
          {/* 1. LIKED PLACES */}
          {activeTab === 'likes' && (
            <div className="space-y-3">
              {likedPlaces.length === 0 ? (
                <div className="py-12 text-center text-slate-400">
                  <Heart className="w-12 h-12 mx-auto mb-2 text-slate-300 dark:text-slate-700" />
                  <p className="text-xs">Henüz beğendiğiniz bir mekan yok.</p>
                </div>
              ) : (
                likedPlaces.map((place) => (
                  <div
                    key={place.id}
                    className={`flex items-center justify-between gap-3 p-3 rounded-2xl border transition-all ${
                      isWinter
                        ? 'bg-slate-800/50 border-slate-700 hover:border-slate-600'
                        : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div
                      className="flex items-center gap-3 cursor-pointer flex-1 min-w-0"
                      onClick={() => {
                        onClose();
                        onSelectPlace(place);
                      }}
                    >
                      <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0">
                        <PlaceImage
                          src={place.image}
                          alt={place.name}
                          category={place.category}
                          name={place.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-bold text-xs sm:text-sm truncate">
                          {place.name}
                        </h4>
                        <p className="text-[11px] text-slate-400 truncate">
                          {place.address}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleLike(place.id)}
                      className="p-2 rounded-xl text-rose-500 hover:bg-rose-500/10 transition-colors"
                      title="Beğeniden Çıkar"
                    >
                      <Heart className="w-4 h-4 fill-rose-500" />
                    </button>
                  </div>
                ))
              )}
            </div>
          )}

          {/* 2. REVIEWS */}
          {activeTab === 'reviews' && (
            <div className="space-y-3">
              {myReviews.length === 0 ? (
                <div className="py-12 text-center text-slate-400">
                  <MessageSquare className="w-12 h-12 mx-auto mb-2 text-slate-300 dark:text-slate-700" />
                  <p className="text-xs">Henüz bir mekana yorum yapmadınız.</p>
                  <p className="text-[11px] text-slate-500 mt-1">
                    Mekan detaylarında deneyimlerinizi ve puanınızı paylaşabilirsiniz.
                  </p>
                </div>
              ) : (
                myReviews.map((rev) => {
                  const place = allPlaces.find((p) => p.id === rev.placeId);
                  return (
                    <div
                      key={rev.id}
                      className={`p-4 rounded-2xl border ${
                        isWinter
                          ? 'bg-slate-800/50 border-slate-700'
                          : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-bold text-xs text-amber-500">
                          {place ? place.name : 'Tunceli Mekanı'}
                        </span>
                        <div className="flex items-center gap-1 text-amber-400 text-xs">
                          {Array.from({ length: rev.rating }).map((_, i) => (
                            <Star key={i} className="w-3 h-3 fill-amber-400" />
                          ))}
                          <span className="text-[11px] text-slate-400 ml-1">
                            {rev.date}
                          </span>
                        </div>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        "{rev.text}"
                      </p>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {/* 3. EDIT PROFILE */}
          {activeTab === 'edit' && (
            <form onSubmit={handleSaveProfile} className="space-y-4 text-xs sm:text-sm">
              {/* Avatar Selector */}
              <div>
                <label className="font-semibold block mb-2">
                  Dersim Temalı Profil Avatarın
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {AVATAR_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setAvatar(opt.emoji)}
                      className={`p-2.5 rounded-2xl border text-center transition-all flex flex-col items-center gap-1 ${
                        avatar === opt.emoji
                          ? 'bg-amber-500/20 border-amber-500 ring-2 ring-amber-500/40'
                          : isWinter
                          ? 'bg-slate-800 border-slate-700 hover:bg-slate-750'
                          : 'bg-slate-100 border-slate-200 hover:bg-slate-200'
                      }`}
                    >
                      <span className="text-2xl">{opt.emoji}</span>
                      <span className="text-[10px] font-medium leading-tight line-clamp-1">
                        {opt.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Name & Badge */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold block mb-1">Adın / Takma Adın</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent focus:ring-2 focus:ring-teal-500 outline-none"
                  />
                </div>

                <div>
                  <label className="font-semibold block mb-1">Gezgin Ünvanın</label>
                  <select
                    value={badge}
                    onChange={(e) => setBadge(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-teal-500 outline-none"
                  >
                    {BADGE_OPTIONS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Bio */}
              <div>
                <label className="font-semibold block mb-1">Kısa Biyografi</label>
                <textarea
                  rows={2}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent focus:ring-2 focus:ring-teal-500 outline-none resize-none"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl font-bold bg-amber-500 hover:bg-amber-400 text-white flex items-center justify-center gap-2 shadow-md transition-all"
              >
                <Check className="w-4 h-4" />
                <span>Profili Güncelle</span>
              </button>

              {saveSuccess && (
                <p className="text-xs text-emerald-500 font-bold text-center animate-fadeIn">
                  ✓ Profil bilgilerin başarıyla kaydedildi!
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
