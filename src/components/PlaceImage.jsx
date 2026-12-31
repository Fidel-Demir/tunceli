import React, { useState } from 'react';
import { useSeason } from '../context/SeasonContext';

export default function PlaceImage({ src, alt, category, name, className = '' }) {
  const [hasError, setHasError] = useState(false);
  const { isWinter } = useSeason();

  const getCategoryEmoji = (cat) => {
    switch (cat) {
      case 'dukkan':
        return '🏪';
      case 'kafe':
        return '☕';
      case 'restoran':
        return '🍽️';
      case 'tatli':
        return '🍨';
      case 'yuzme':
        return '🏊‍♂️';
      case 'gezilecek':
        return '🏛️';
      case 'park':
        return '🌳';
      case 'aktivite':
        return '🎿';
      default:
        return '🏔️';
    }
  };

  if (hasError || !src) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center p-4 text-center select-none ${
          isWinter
            ? 'bg-gradient-to-br from-slate-900 via-sky-950 to-slate-950 text-sky-200 border-b border-slate-800'
            : 'bg-gradient-to-br from-teal-900 via-emerald-800 to-cyan-950 text-teal-100 border-b border-teal-800'
        } ${className}`}
      >
        <span className="text-4xl mb-2 filter drop-shadow-md">
          {getCategoryEmoji(category)}
        </span>
        <span className="text-xs font-bold tracking-wide uppercase opacity-90 line-clamp-1 max-w-[80%]">
          {name}
        </span>
        <span className="text-[10px] opacity-60 mt-0.5 font-medium">
          Tunceli / Dersim
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setHasError(true)}
      className={`w-full h-full object-cover ${className}`}
      loading="lazy"
    />
  );
}
