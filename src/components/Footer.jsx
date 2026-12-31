import React from 'react';
import { useSeason } from '../context/SeasonContext';
import { Compass, Heart, Sun, Snowflake, ArrowUp } from 'lucide-react';

export default function Footer({ onSelectCategory }) {
  const { isWinter, toggleSeason } = useSeason();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className={`border-t transition-colors ${
        isWinter
          ? 'bg-slate-950 border-slate-800 text-slate-400'
          : 'bg-slate-900 border-slate-800 text-slate-300'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Brand */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5 text-white">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white">
                <Compass className="w-6 h-6" />
              </div>
              <span className="font-extrabold text-xl tracking-tight">TUNCELİ REHBERİ</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 max-w-sm leading-relaxed">
              Tunceli Merkez ve çevresini avucunuzun içine getiren bağımsız keşif platformu. Munzur’un kutsal sularına, doğasına ve kadim kültürüne saygıyla hazırlandı.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span>💧 "Munzur akar, can verir; korumak hepimizin borcudur."</span>
            </div>
          </div>

          {/* Quick Categories */}
          <div>
            <h4 className="font-bold text-sm text-white mb-3">Hızlı Kategoriler</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onSelectCategory('gezilecek')}
                  className="hover:text-white transition-colors"
                >
                  🏛️ Gezilecek Yerler & Tarih
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectCategory('kafe')}
                  className="hover:text-white transition-colors"
                >
                  ☕ Kafeler & Kitap Evleri
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectCategory('restoran')}
                  className="hover:text-white transition-colors"
                >
                  🍽️ Restoranlar & Munzur Alabalığı
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectCategory('tatli')}
                  className="hover:text-white transition-colors"
                >
                  🍨 Tatlıcılar & Keçi Sütü Dondurma
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectCategory('aktivite')}
                  className="hover:text-white transition-colors"
                >
                  🎿 Yaz & Kış Aktiviteleri
                </button>
              </li>
            </ul>
          </div>

          {/* Seasonal & Actions */}
          <div>
            <h4 className="font-bold text-sm text-white mb-3">Mevsim Deneyimi</h4>
            <div className="space-y-3 text-xs">
              <p className="text-slate-400">
                Sitenin tüm içeriğini ve önerilerini mevsime göre dönüştürün:
              </p>
              <button
                onClick={toggleSeason}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold transition-colors"
              >
                {isWinter ? (
                  <>
                    <Sun className="w-4 h-4 text-amber-400" />
                    <span>Yaz Moduna Geç (Güneş & Rafting)</span>
                  </>
                ) : (
                  <>
                    <Snowflake className="w-4 h-4 text-sky-400" />
                    <span>Kış Moduna Geç (Kar & Kayak)</span>
                  </>
                )}
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Tunceli Avucunun İçinde. Tüm hakları saklıdır.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              Dersim için sevgiyle <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> geliştirildi
            </span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
              title="Yukarı Çık"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
