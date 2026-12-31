import React, { useState } from 'react';
import { useSeason } from '../context/SeasonContext';
import { LOCAL_TIPS } from '../data/tips';
import { ChevronDown, Sparkles, BookOpen } from 'lucide-react';

export default function LocalTipsSection() {
  const { isWinter } = useSeason();
  const [expandedId, setExpandedId] = useState(LOCAL_TIPS[0].id);

  return (
    <section className="py-12 border-t border-slate-200/80 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 text-amber-500 font-bold text-xs uppercase tracking-wider mb-2">
              <Sparkles className="w-4 h-4" />
              <span>Dersim Kültürü & Rehber Notları</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
              Tunceli’yi Bir Yerli Gibi Yaşayın
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md">
            Şavak tulum peynirinden Zerefet (Babuko) ritüeline, Munzur suyuna saygı kültüründen kitap kafelerine kadar bilmeniz gerekenler.
          </p>
        </div>

        {/* Tips Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {LOCAL_TIPS.map((tip) => {
            const isExpanded = expandedId === tip.id;

            return (
              <div
                key={tip.id}
                onClick={() => setExpandedId(isExpanded ? null : tip.id)}
                className={`cursor-pointer rounded-3xl p-5 border transition-all duration-300 flex flex-col justify-between ${
                  isExpanded
                    ? isWinter
                      ? 'bg-slate-800/90 border-sky-500/50 shadow-lg'
                      : 'bg-white border-teal-500/50 shadow-lg ring-1 ring-teal-500/20'
                    : isWinter
                    ? 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                    : 'bg-slate-50 hover:bg-white border-slate-200/80 hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl">{tip.icon}</span>
                    <span
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                        isWinter
                          ? 'bg-sky-500/10 text-sky-400 border border-sky-400/20'
                          : 'bg-emerald-500/10 text-emerald-700 border border-emerald-400/20'
                      }`}
                    >
                      {tip.category}
                    </span>
                  </div>

                  <h3 className="font-bold text-base text-slate-900 dark:text-slate-100 mb-1.5 leading-snug">
                    {tip.title}
                  </h3>

                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-3">
                    {tip.summary}
                  </p>

                  {isExpanded && (
                    <div
                      className={`p-3 rounded-2xl text-xs leading-relaxed mt-2 border animate-fadeIn ${
                        isWinter
                          ? 'bg-slate-950/60 border-slate-700 text-slate-300'
                          : 'bg-emerald-50/50 border-emerald-100 text-emerald-950'
                      }`}
                    >
                      {tip.content}
                    </div>
                  )}
                </div>

                <div className="pt-3 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-slate-400">
                  <span>{isExpanded ? 'Daha Az Göster' : 'Detayları Oku'}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-300 ${
                      isExpanded ? 'rotate-180 text-amber-500' : ''
                    }`}
                  />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
