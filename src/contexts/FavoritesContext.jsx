import React, { createContext, useContext, useState } from "react";

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  function addFavorite(user) {
    const exists = favorites.find((item) => item.id === user.id);

    if (!exists) {
      setFavorites([...favorites, user]);
    }
  }

  function removeFavorite(id) {
    setFavorites(favorites.filter((user) => user.id !== id));
  }

  function isFavorite(id) {
    return favorites.some((user) => user.id === id);
  }

  return (
    <FavoritesContext.Provider
      value={{ favorites, addFavorite, removeFavorite, isFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesContext);
}