import React, { createContext, useContext, useState, useEffect } from 'react';

const UserContext = createContext();

export const AVATAR_OPTIONS = [
  { id: 'keci', emoji: '🐐', label: 'Munzur Dağ Keçisi' },
  { id: 'balik', emoji: '🐟', label: 'Kırmızı Benekli Alabalık' },
  { id: 'kartal', emoji: '🦅', label: 'Dersim Kartalı' },
  { id: 'cicek', emoji: '🌸', label: 'Munzur Kardeleni' },
  { id: 'gunes', emoji: '☀️', label: 'Dersim Güneşi' },
  { id: 'kar', emoji: '❄️', label: 'Munzur Karı' },
  { id: 'doga', emoji: '🌿', label: 'Dağ Kekiği' },
  { id: 'ates', emoji: '🔥', label: 'Köz Ateşi' },
];

export const BADGE_OPTIONS = [
  'Dersim Kaşifi',
  'Munzur Aşığı',
  'Lezzet Avcısı',
  'Doğa Tutkunu',
  'Tunceli Yerlisi',
];

export function UserProvider({ children }) {
  // Profile State
  const [profile, setProfile] = useState(() => {
    try {
      const saved = localStorage.getItem('tunceli_user_profile');
      return saved
        ? JSON.parse(saved)
        : {
            name: 'Munzur Kaşifi',
            avatar: '🐐',
            badge: 'Dersim Kaşifi',
            bio: 'Munzur dağlarının huzurunu, serin sularını ve yerel dükkanlarını keşfeden bir gezgin.',
          };
    } catch {
      return {
        name: 'Munzur Kaşifi',
        avatar: '🐐',
        badge: 'Dersim Kaşifi',
        bio: 'Munzur dağlarının huzurunu, serin sularını ve yerel dükkanlarını keşfeden bir gezgin.',
      };
    }
  });

  // Likes State (No fake likes, starts empty or with user's actual choices)
  const [likes, setLikes] = useState(() => {
    try {
      const saved = localStorage.getItem('tunceli_user_likes');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Reviews State (No fake reviews, starts completely empty)
  const [reviews, setReviews] = useState(() => {
    try {
      const saved = localStorage.getItem('tunceli_user_reviews');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('tunceli_user_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('tunceli_user_likes', JSON.stringify(likes));
  }, [likes]);

  useEffect(() => {
    localStorage.setItem('tunceli_user_reviews', JSON.stringify(reviews));
  }, [reviews]);

  // Update profile
  const updateProfile = (updates) => {
    setProfile((prev) => ({ ...prev, ...updates }));
  };

  // Toggle Like for a place
  const toggleLike = (placeId) => {
    setLikes((prev) =>
      prev.includes(placeId) ? prev.filter((id) => id !== placeId) : [...prev, placeId]
    );
  };

  // Check if user liked place
  const isPlaceLiked = (placeId) => likes.includes(placeId);

  // Add review
  const addReview = (placeId, { rating, text }) => {
    const newRev = {
      id: `rev-${Date.now()}`,
      placeId,
      author: profile.name,
      avatar: profile.avatar,
      rating: Number(rating) || 5,
      text: text.trim(),
      date: 'Az önce',
    };
    setReviews((prev) => [newRev, ...prev]);
  };

  // Get reviews for a specific place
  const getPlaceReviews = (placeId) => {
    return reviews.filter((r) => r.placeId === placeId);
  };

  // User's own reviews
  const myReviews = reviews.filter((r) => r.author === profile.name);

  return (
    <UserContext.Provider
      value={{
        profile,
        updateProfile,
        likes,
        toggleLike,
        isPlaceLiked,
        reviews,
        addReview,
        getPlaceReviews,
        myReviews,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}
