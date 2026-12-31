import React, { useEffect, useRef } from 'react';
import { useSeason } from '../context/SeasonContext';
import L from 'leaflet';

export default function InteractiveMap({ places, onSelectPlace, focusPlace }) {
  const { isWinter } = useSeason();
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markersMapRef = useRef({});

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      // Center of Tunceli
      const map = L.map(mapContainerRef.current, {
        center: [39.105, 39.547],
        zoom: 14,
        scrollWheelZoom: true,
      });

      // Tile layer (OpenStreetMap)
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(map);

      mapInstanceRef.current = map;
    }
  }, []);

  // Update Markers when places or season changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Remove existing markers
    Object.values(markersMapRef.current).forEach((marker) => marker.remove());
    markersMapRef.current = {};

    // Category emoji helper
    const getCategoryEmoji = (category) => {
      switch (category) {
        case 'dukkan':
          return '🏪';
        case 'yuzme':
          return '🏊‍♂️';
        case 'gezilecek':
          return '🏛️';
        case 'kafe':
          return '☕';
        case 'restoran':
          return '🍽️';
        case 'tatli':
          return '🍨';
        case 'park':
          return '🌳';
        case 'aktivite':
          return '🎿';
        default:
          return '📍';
      }
    };

    const newMarkers = [];
    const bounds = L.latLngBounds([]);

    places.forEach((place) => {
      if (!place.lat || !place.lng) return;

      const emoji = getCategoryEmoji(place.category);
      const isFavSeason = isWinter
        ? place.seasonSuitability === 'winter_fav'
        : place.seasonSuitability === 'summer_fav';

      const pinBg = isFavSeason
        ? isWinter
          ? '#0284c7' // sky-600
          : '#059669' // emerald-600
        : '#334155'; // slate-700

      // Create custom DivIcon
      const customIcon = L.divIcon({
        className: 'custom-map-pin',
        html: `
          <div style="
            background: ${pinBg};
            color: white;
            width: 38px;
            height: 38px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 18px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.35);
            border: 2px solid white;
            cursor: pointer;
            transition: transform 0.2s;
          ">
            ${emoji}
          </div>
        `,
        iconSize: [38, 38],
        iconAnchor: [19, 19],
        popupAnchor: [0, -22],
      });

      const marker = L.marker([place.lat, place.lng], { icon: customIcon }).addTo(map);
      markersMapRef.current[place.id] = marker;

      const ratingBadge =
        place.reviewsCount > 0
          ? `★ ${place.rating} (${place.reviewsCount})`
          : '★ Yeni Mekan';

      // Popup content
      const popupHtml = `
        <div style="min-width: 220px; max-width: 280px; font-family: system-ui, sans-serif;">
          <div style="position: relative; height: 115px; border-radius: 10px; overflow: hidden; margin-bottom: 8px; background: #0f172a; display: flex; align-items: center; justify-content: center;">
            <span style="font-size: 32px; opacity: 0.8;">${emoji}</span>
            <img src="${place.image}" onerror="this.style.display='none'" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover;" />
            <div style="position: absolute; bottom: 4px; left: 6px; background: rgba(0,0,0,0.75); color: white; padding: 2px 6px; border-radius: 4px; font-size: 11px; font-weight: bold; z-index: 2;">
              ${ratingBadge}
            </div>
          </div>
          <h4 style="margin: 0 0 4px 0; font-size: 14px; font-weight: bold; color: #0f172a;">${place.name}</h4>
          <p style="margin: 0 0 8px 0; font-size: 11px; color: #64748b; line-height: 1.3;">${place.address}</p>
          <div style="font-size: 11px; color: #b45309; font-weight: 600; margin-bottom: 8px;">
            ✨ ${place.mustTry}
          </div>
          <div style="display: flex; gap: 6px;">
            <button id="map-select-${place.id}" style="flex: 1; padding: 6px 8px; font-size: 11px; font-weight: bold; background: #0f172a; color: white; border: none; border-radius: 6px; cursor: pointer;">
              Detayları Aç
            </button>
            <a href="https://www.google.com/maps/search/?api=1&query=${place.lat},${place.lng}" target="_blank" rel="noopener noreferrer" style="padding: 6px 10px; font-size: 11px; font-weight: bold; background: #2563eb; color: white; text-decoration: none; border-radius: 6px; display: inline-flex; align-items: center; justify-content: center;">
              Google Harita
            </a>
          </div>
        </div>
      `;

      marker.bindPopup(popupHtml);

      // When popup opens, attach click listener to details button
      marker.on('popupopen', () => {
        const btn = document.getElementById(`map-select-${place.id}`);
        if (btn) {
          btn.onclick = () => onSelectPlace(place);
        }
      });

      bounds.extend([place.lat, place.lng]);
      newMarkers.push(marker);
    });

    // If a specific place was requested to focus, focus directly on it!
    if (focusPlace && focusPlace.lat && focusPlace.lng) {
      setTimeout(() => {
        if (mapInstanceRef.current) {
          mapInstanceRef.current.invalidateSize();
          mapInstanceRef.current.setView([focusPlace.lat, focusPlace.lng], 16, { animate: true });
          const targetMarker = markersMapRef.current[focusPlace.id];
          if (targetMarker) {
            targetMarker.openPopup();
          }
        }
      }, 100);
    } else if (newMarkers.length > 0) {
      setTimeout(() => {
        if (mapInstanceRef.current) {
          mapInstanceRef.current.invalidateSize();
          mapInstanceRef.current.fitBounds(bounds, { padding: [50, 50], maxZoom: 15 });
        }
      }, 100);
    }
  }, [places, isWinter, onSelectPlace, focusPlace]);

  return (
    <div
      id="interactive-map-section"
      className="relative w-full h-[650px] rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-xl bg-slate-100 dark:bg-slate-900"
    >
      <div ref={mapContainerRef} className="w-full h-full" />
      
      {/* Map Legend Overlay */}
      <div className="absolute top-4 right-4 z-[500] bg-white/95 dark:bg-slate-900/95 backdrop-blur-md p-3 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 text-xs hidden sm:block">
        <span className="font-bold text-slate-900 dark:text-slate-100 block mb-2">
          Harita Kategorileri
        </span>
        <div className="space-y-1.5 text-slate-600 dark:text-slate-300">
          <div className="flex items-center gap-2">
            <span>🏪</span> <span>Yöresel Dükkan & Çarşı</span>
          </div>
          <div className="flex items-center gap-2">
            <span>🏊‍♂️</span> <span>Yüzme & Doğal Plaj</span>
          </div>
          <div className="flex items-center gap-2">
            <span>🏛️</span> <span>Gezilecek & Tarih</span>
          </div>
          <div className="flex items-center gap-2">
            <span>☕</span> <span>Kafeler & Çay</span>
          </div>
          <div className="flex items-center gap-2">
            <span>🍽️</span> <span>Restoranlar & Sofra</span>
          </div>
          <div className="flex items-center gap-2">
            <span>🍨</span> <span>Pastaneler & Tatlı</span>
          </div>
          <div className="flex items-center gap-2">
            <span>🌳</span> <span>Parklar & Mesire</span>
          </div>
          <div className="flex items-center gap-2">
            <span>🎿</span> <span>Aktiviteler & Doğa</span>
          </div>
        </div>
      </div>
    </div>
  );
}
