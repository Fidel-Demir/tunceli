import React, { createContext, useContext, useState, useEffect } from 'react';
import { SEASONS } from '../data/seasons';

const SeasonContext = createContext();

export function SeasonProvider({ children }) {
  // Default to 'yaz' or saved preference
  const [season, setSeason] = useState(() => {
    const saved = localStorage.getItem('tunceli_season');
    if (saved === 'kis' || saved === 'yaz') return saved;
    // Current month check: Dec, Jan, Feb, Mar is winter
    const month = new Date().getMonth();
    return (month === 11 || month === 0 || month === 1 || month === 2) ? 'kis' : 'yaz';
  });

  useEffect(() => {
    localStorage.setItem('tunceli_season', season);
    if (season === 'kis') {
      document.documentElement.classList.add('winter-mode', 'dark');
      document.documentElement.classList.remove('summer-mode');
      document.body.style.backgroundColor = '#020617';
      document.body.style.color = '#f8fafc';
    } else {
      document.documentElement.classList.add('summer-mode');
      document.documentElement.classList.remove('winter-mode', 'dark');
      document.body.style.backgroundColor = '#f8fafc';
      document.body.style.color = '#0f172a';
    }
  }, [season]);

  const toggleSeason = () => {
    setSeason((prev) => (prev === 'yaz' ? 'kis' : 'yaz'));
  };

  const currentSeasonData = SEASONS[season];

  return (
    <SeasonContext.Provider
      value={{
        season,
        setSeason,
        toggleSeason,
        seasonData: currentSeasonData,
        isWinter: season === 'kis',
        isSummer: season === 'yaz',
      }}
    >
      {children}
    </SeasonContext.Provider>
  );
}

export function useSeason() {
  const context = useContext(SeasonContext);
  if (!context) {
    throw new Error('useSeason must be used within a SeasonProvider');
  }
  return context;
}
