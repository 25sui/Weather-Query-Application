import { useState, useEffect, useCallback } from 'react';
import type { City } from '../types';

const STORAGE_KEY = 'weather_favorites';
const MAX_FAVORITES = 10;

export const useFavorites = () => {
  const [favorites, setFavorites] = useState<City[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setFavorites(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to load favorites:', e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const addFavorite = useCallback((city: City) => {
    setFavorites((prev) => {
      if (prev.length >= MAX_FAVORITES) {
        return prev;
      }
      const exists = prev.some((c) => c.id === city.id);
      if (exists) {
        return prev;
      }
      return [...prev, city];
    });
  }, []);

  const removeFavorite = useCallback((cityId: string) => {
    setFavorites((prev) => prev.filter((c) => c.id !== cityId));
  }, []);

  const isFavorite = useCallback(
    (cityId: string) => {
      return favorites.some((c) => c.id === cityId);
    },
    [favorites]
  );

  return {
    favorites,
    addFavorite,
    removeFavorite,
    isFavorite,
  };
};
