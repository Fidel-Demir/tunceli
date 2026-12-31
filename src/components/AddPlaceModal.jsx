import React, { useState } from 'react';
import { useSeason } from '../context/SeasonContext';
import { X, PlusCircle, CheckCircle, Store, MapPin, Sparkles } from 'lucide-react';
import { CATEGORIES } from '../data/categories';

export default function AddPlaceModal({ isOpen, onClose, onAddPlace }) {
  const { isWinter } = useSeason();
  const [formData, setFormData] = useState({
    name: '',
    category: 'kafe',
    address: '',
    mustTry: '',
    description: '',
    summerTip: '',
    winterTip: '',
    phone: '',
    priceRange: '₺₺',
    image: '',
  });

  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.address) return;

    const newPlace = {
      ...formData,
      id: `user-${Date.now()}`,
      rating: 5.0,
      reviewsCount: 1,
      seasonSuitability: 'both',
      lat: 39.108 + (Math.random() - 0.5) * 0.01,
      lng: 39.548 + (Math.random() - 0.5) * 0.01,
      tags: ['Yerel Öneri', 'Yeni Eklenen', formData.category],
      image:
        formData.image ||
        'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80',
      isNearCenter: false,
    };

    onAddPlace(newPlace);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 1600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div
        className={`relative w-full max-w-xl rounded-3xl overflow-hidden shadow-2xl border my-8 transition-colors p-6 sm:p-8 ${
          isWinter
            ? 'bg-slate-900 text-slate-100 border-slate-700'
            : 'bg-white text-slate-800 border-slate-200'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          type="button"
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-12 flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center mb-4">
              <CheckCircle className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Mekan Başarıyla Eklendi!</h3>
            <p className="text-sm text-slate-400 max-w-xs">
              Mekanınız Tunceli şehir rehberine eklendi ve listede hemen görüntülenebilir hale geldi.
            </p>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div
                className={`p-3 rounded-2xl ${
                  isWinter
                    ? 'bg-sky-500/20 text-sky-400'
                    : 'bg-emerald-500/20 text-emerald-600'
                }`}
              >
                <Store className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold tracking-tight">
                  Tunceli Rehberine Mekan Ekle
                </h3>
                <p className="text-xs text-slate-400">
                  İşletmenizi veya keşfettiğiniz güzel bir köşeyi Tunceli rehberine kazandırın.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
              {/* Name & Category */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold block mb-1">Mekan Adı *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Örn: Munzur Seyir Bahçesi"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                </div>

                <div>
                  <label className="font-semibold block mb-1">Kategori *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-emerald-500 outline-none"
                  >
                    {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Address & Price */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="sm:col-span-2">
                  <label className="font-semibold block mb-1">Adres / Konum *</label>
                  <input
                    type="text"
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="Örn: Moğultay Mah. Munzur Caddesi"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent focus:ring-2 focus:ring-emerald-500 outline-none"
                  />
                </div>

                <div>
                  <label className="font-semibold block mb-1">Fiyat Segmenti</label>
                  <select
                    value={formData.priceRange}
                    onChange={(e) => setFormData({ ...formData, priceRange: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-emerald-500 outline-none"
                  >
                    <option value="₺">₺ (Uygun)</option>
                    <option value="₺₺">₺₺ (Orta)</option>
                    <option value="₺₺₺">₺₺₺ (Lüks)</option>
                    <option value="Ücretsiz">Ücretsiz</option>
                  </select>
                </div>
              </div>

              {/* Must Try / Signature */}
              <div>
                <label className="font-semibold block mb-1">
                  Öne Çıkan / Mutlaka Denenmesi Gereken Lezzet veya Deneyim
                </label>
                <input
                  type="text"
                  value={formData.mustTry}
                  onChange={(e) => setFormData({ ...formData, mustTry: e.target.value })}
                  placeholder="Örn: Dağ kekiği çayı ve fırında sıcak helva"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent focus:ring-2 focus:ring-emerald-500 outline-none"
                />
              </div>

              {/* Description */}
              <div>
                <label className="font-semibold block mb-1">Mekan Açıklaması</label>
                <textarea
                  rows={2}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Mekanın atmosferi, nehir manzarası, çalışanların ilgisi..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent focus:ring-2 focus:ring-emerald-500 outline-none resize-none"
                />
              </div>

              {/* Summer & Winter Tips */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold block mb-1 text-emerald-600 dark:text-emerald-400">
                    ☀️ Yazın Tavsiyesi
                  </label>
                  <input
                    type="text"
                    value={formData.summerTip}
                    onChange={(e) => setFormData({ ...formData, summerTip: e.target.value })}
                    placeholder="Örn: Açık terasında soğuk içecekler"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent focus:ring-2 focus:ring-emerald-500 outline-none text-xs"
                  />
                </div>

                <div>
                  <label className="font-semibold block mb-1 text-sky-600 dark:text-sky-400">
                    ❄️ Kışın Tavsiyesi
                  </label>
                  <input
                    type="text"
                    value={formData.winterTip}
                    onChange={(e) => setFormData({ ...formData, winterTip: e.target.value })}
                    placeholder="Örn: Soba başında sıcak salep"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent focus:ring-2 focus:ring-sky-500 outline-none text-xs"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  className={`w-full py-3 rounded-2xl font-bold text-white transition-all shadow-lg flex items-center justify-center gap-2 ${
                    isWinter
                      ? 'bg-sky-600 hover:bg-sky-500 shadow-sky-600/30'
                      : 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-600/30'
                  }`}
                >
                  <PlusCircle className="w-5 h-5" />
                  <span>Rehbere Kaydet</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
