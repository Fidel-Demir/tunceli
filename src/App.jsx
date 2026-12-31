import React, { useState, useMemo, useEffect } from 'react';
import { SeasonProvider, useSeason } from './context/SeasonContext';
import { UserProvider } from './context/UserContext';
import { PLACES } from './data/places';
import SnowParticles from './components/SnowParticles';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import SeasonBanner from './components/SeasonBanner';
import VibeSelector from './components/VibeSelector';
import CategoryTabs from './components/CategoryTabs';
import PlaceCard from './components/PlaceCard';
import PlaceModal from './components/PlaceModal';
import InteractiveMap from './components/InteractiveMap';
import FavoritesDrawer from './components/FavoritesDrawer';
import AddPlaceModal from './components/AddPlaceModal';
import UserProfileModal from './components/UserProfileModal';
import LocalTipsSection from './components/LocalTipsSection';
import Footer from './components/Footer';
import { RotateCcw } from 'lucide-react';

function MainApp() {
  const { isWinter } = useSeason();

  // User-added places from localStorage
  const [customPlaces, setCustomPlaces] = useState(() => {
    try {
      const saved = localStorage.getItem('tunceli_custom_places');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Combine default places with custom user places
  const allPlaces = useMemo(() => {
    return [...PLACES, ...customPlaces];
  }, [customPlaces]);

  // Search & Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedVibe, setSelectedVibe] = useState('all');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'map'

  // Modals & Drawers
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [focusPlace, setFocusPlace] = useState(null);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [isAddPlaceOpen, setIsAddPlaceOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Favorites state with localStorage
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('tunceli_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('tunceli_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (placeId) => {
    setFavorites((prev) =>
      prev.includes(placeId)
        ? prev.filter((id) => id !== placeId)
        : [...prev, placeId]
    );
  };

  const clearFavorites = () => {
    if (window.confirm('Tüm gezi rotanızı temizlemek istediğinize emin misiniz?')) {
      setFavorites([]);
    }
  };

  const handleAddPlace = (newPlace) => {
    const updated = [newPlace, ...customPlaces];
    setCustomPlaces(updated);
    localStorage.setItem('tunceli_custom_places', JSON.stringify(updated));
  };

  // Direct Locate on Map function (pans & zooms to exact pin)
  const handleLocateOnMap = (place) => {
    setViewMode('map');
    setFocusPlace(place);
    setTimeout(() => {
      const mapElem = document.getElementById('interactive-map-section');
      if (mapElem) {
        mapElem.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 150);
  };

  // Reset all filters
  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedVibe('all');
  };

  // Daily Featured Spot based on season
  const dailySpot = useMemo(() => {
    const seasonFiltered = allPlaces.filter((p) =>
      isWinter
        ? p.seasonSuitability === 'winter_fav' || p.seasonSuitability === 'both'
        : p.seasonSuitability === 'summer_fav' || p.seasonSuitability === 'both'
    );
    return seasonFiltered[0] || allPlaces[0];
  }, [allPlaces, isWinter]);

  // Filtered Places
  const filteredPlaces = useMemo(() => {
    return allPlaces.filter((place) => {
      // 1. Search Query Filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchName = place.name.toLowerCase().includes(query);
        const matchAddress = place.address.toLowerCase().includes(query);
        const matchDesc = place.description.toLowerCase().includes(query);
        const matchMustTry = place.mustTry.toLowerCase().includes(query);
        const matchTags = place.tags.some((t) => t.toLowerCase().includes(query));
        const matchCategory = place.category.toLowerCase().includes(query);

        if (
          !matchName &&
          !matchAddress &&
          !matchDesc &&
          !matchMustTry &&
          !matchTags &&
          !matchCategory
        ) {
          return false;
        }
      }

      // 2. Category Filter
      if (selectedCategory !== 'all' && place.category !== selectedCategory) {
        return false;
      }

      // 3. Vibe Filter
      if (selectedVibe !== 'all') {
        if (selectedVibe === 'tatli' && place.category !== 'tatli' && !place.vibes.includes('tatli')) {
          return false;
        }
        if (selectedVibe === 'alabalik' && !place.vibes.includes('alabalik')) {
          return false;
        }
        if (selectedVibe === 'yoresel' && !place.vibes.includes('yoresel')) {
          return false;
        }
        if (selectedVibe === 'kitap_kahve' && !place.vibes.includes('kitap_kahve')) {
          return false;
        }
        if (selectedVibe === 'nehir_yuruyus' && !place.vibes.includes('nehir_yuruyus')) {
          return false;
        }
        if (selectedVibe === 'manzara' && !place.vibes.includes('manzara')) {
          return false;
        }
        if (selectedVibe === 'kis_sicaklik' && !place.vibes.includes('kis_sicaklik')) {
          return false;
        }
        if (selectedVibe === 'yaz_serinlik' && place.category !== 'yuzme' && !place.vibes.includes('yaz_serinlik')) {
          return false;
        }
      }

      return true;
    });
  }, [allPlaces, searchQuery, selectedCategory, selectedVibe]);

  // Category counts for badges
  const categoryCounts = useMemo(() => {
    const counts = { all: allPlaces.length };
    allPlaces.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, [allPlaces]);

  const hasActiveFilters =
    searchQuery.trim() !== '' || selectedCategory !== 'all' || selectedVibe !== 'all';

  return (
    <div
      className={`min-h-screen w-full max-w-full overflow-x-hidden transition-colors duration-300 flex flex-col ${
        isWinter ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* Winter Snow Particle Ambiance (Lightweight) */}
      <SnowParticles />

      {/* Main Navbar */}
      <Navbar
        favoritesCount={favorites.length}
        onOpenFavorites={() => setIsFavoritesOpen(true)}
        onOpenAddPlace={() => setIsAddPlaceOpen(true)}
        onOpenProfile={() => setIsProfileOpen(true)}
        viewMode={viewMode}
        setViewMode={setViewMode}
      />

      {/* Hero Section */}
      <HeroBanner
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        dailySpot={dailySpot}
        onSelectPlace={setSelectedPlace}
      />

      {/* Seasonal Activity Highlights */}
      <SeasonBanner />

      {/* Mood / "Canım Ne İstiyor?" Selector */}
      <VibeSelector
        selectedVibe={selectedVibe}
        onSelectVibe={setSelectedVibe}
      />

      {/* Category Tabs */}
      <CategoryTabs
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        categoryCounts={categoryCounts}
      />

      {/* Results Header & Grid/Map View */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        
        {/* Results Info Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight flex items-center gap-2">
              <span>Keşfedilecek Yerler</span>
              <span
                className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                  isWinter
                    ? 'bg-sky-500/20 text-sky-300'
                    : 'bg-emerald-500/20 text-emerald-700'
                }`}
              >
                {filteredPlaces.length} Mekan
              </span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Tunceli Merkez ve çevresi {isWinter ? 'kış' : 'yaz'} dönemi seçenekleri
            </p>
          </div>

          {/* Active Filter Badges and Reset Button */}
          {hasActiveFilters && (
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs text-slate-400">Aktif Filtreler:</span>
              {selectedCategory !== 'all' && (
                <span className="text-xs px-2.5 py-1 rounded-full bg-slate-200 dark:bg-slate-800 font-semibold">
                  Kategori: {selectedCategory}
                </span>
              )}
              {selectedVibe !== 'all' && (
                <span className="text-xs px-2.5 py-1 rounded-full bg-slate-200 dark:bg-slate-800 font-semibold">
                  İstek: {selectedVibe}
                </span>
              )}
              {searchQuery && (
                <span className="text-xs px-2.5 py-1 rounded-full bg-slate-200 dark:bg-slate-800 font-semibold">
                  Arama: "{searchQuery}"
                </span>
              )}
              <button
                onClick={resetFilters}
                className="flex items-center gap-1 text-xs font-bold text-rose-500 hover:text-rose-600 px-2 py-1 rounded-lg hover:bg-rose-500/10 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Sıfırla</span>
              </button>
            </div>
          )}
        </div>

        {/* View Switch: Grid or Map */}
        {viewMode === 'grid' ? (
          filteredPlaces.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPlaces.map((place) => (
                <PlaceCard
                  key={place.id}
                  place={place}
                  isFavorite={favorites.includes(place.id)}
                  onToggleFavorite={toggleFavorite}
                  onSelect={setSelectedPlace}
                  onLocateOnMap={handleLocateOnMap}
                />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center rounded-3xl border border-dashed border-slate-300 dark:border-slate-800 p-8">
              <div className="w-16 h-16 mx-auto rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-3xl mb-4">
                🔍
              </div>
              <h3 className="font-bold text-lg mb-1">Eşleşen Mekan Bulunamadı</h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto mb-6">
                Arama kriterlerinizi değiştirebilir veya tüm filtreleri sıfırlayarak Tunceli'deki tüm mekanları görebilirsiniz.
              </p>
              <button
                onClick={resetFilters}
                className="px-5 py-2.5 rounded-xl text-xs font-bold bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:opacity-90 transition-opacity"
              >
                Tüm Mekanları Göster
              </button>
            </div>
          )
        ) : (
          <InteractiveMap
            places={filteredPlaces}
            onSelectPlace={setSelectedPlace}
            focusPlace={focusPlace}
          />
        )}

      </main>

      {/* Local Tips & Culture Section */}
      <LocalTipsSection />

      {/* Footer */}
      <Footer onSelectCategory={(cat) => setSelectedCategory(cat)} />

      {/* Place Detail Modal with Reviews and Likes */}
      {selectedPlace && (
        <PlaceModal
          place={selectedPlace}
          onClose={() => setSelectedPlace(null)}
          isFavorite={favorites.includes(selectedPlace.id)}
          onToggleFavorite={toggleFavorite}
          onLocateOnMap={handleLocateOnMap}
        />
      )}

      {/* Favorites / My Route Drawer */}
      <FavoritesDrawer
        isOpen={isFavoritesOpen}
        onClose={() => setIsFavoritesOpen(false)}
        favorites={favorites}
        allPlaces={allPlaces}
        onToggleFavorite={toggleFavorite}
        onClearFavorites={clearFavorites}
        onSelectPlace={setSelectedPlace}
      />

      {/* User Profile & Liked Places Modal */}
      <UserProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        allPlaces={allPlaces}
        favorites={favorites}
        onSelectPlace={setSelectedPlace}
      />

      {/* Add Place Modal */}
      <AddPlaceModal
        isOpen={isAddPlaceOpen}
        onClose={() => setIsAddPlaceOpen(false)}
        onAddPlace={handleAddPlace}
      />

    </div>
  );
}

export default function App() {
  return (
    <SeasonProvider>
      <UserProvider>
        <MainApp />
      </UserProvider>
    </SeasonProvider>
  );
}
