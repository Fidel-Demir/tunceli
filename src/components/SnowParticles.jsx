import React, { useMemo } from 'react';
import { useSeason } from '../context/SeasonContext';

export default function SnowParticles() {
  const { isWinter } = useSeason();

  // Ultra-lightweight: 14 subtle snowflakes with gentle speeds
  const snowflakes = useMemo(() => {
    return Array.from({ length: 14 }).map((_, i) => ({
      id: i,
      left: `${(i * 7 + 4) % 96}%`,
      animationDuration: `${7 + (i % 5) * 2}s`,
      animationDelay: `${(i % 4) * 1.5}s`,
      fontSize: `${11 + (i % 3) * 3}px`,
      opacity: 0.35 + (i % 3) * 0.15,
    }));
  }, []);

  if (!isWinter) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-30 overflow-hidden" aria-hidden="true">
      {snowflakes.map((flake) => (
        <span
          key={flake.id}
          className="snowflake select-none will-change-transform"
          style={{
            left: flake.left,
            animationDuration: flake.animationDuration,
            animationDelay: flake.animationDelay,
            fontSize: flake.fontSize,
            opacity: flake.opacity,
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
}
