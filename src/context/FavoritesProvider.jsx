import { useEffect, useState } from "react";
import { FavoritesContext } from "./favoritesContext";

const STORAGE_KEY = "favorites";

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  function addToFavorites(movie) {
    setFavorites((currentFavorites) => [...currentFavorites, movie]);
  }

  function removeFromFavorites(movieId) {
    setFavorites((currentFavorites) =>
      currentFavorites.filter((movie) => movie.id !== movieId)
    );
  }

  function isFavorite(movieId) {
    return favorites.some((movie) => movie.id === movieId);
  }

  return (
    <FavoritesContext.Provider
      value={{ favorites, addToFavorites, removeFromFavorites, isFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}
