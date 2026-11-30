import { createContext, useContext, useState } from "react";

// Context API: shared state for the favourite users.
// Any page or component can read it, without passing props down.
const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  function isFavorite(id) {
    return favorites.some((user) => user.id === id);
  }

  function toggleFavorite(user) {
    if (isFavorite(user.id)) {
      setFavorites(favorites.filter((item) => item.id !== user.id));
    } else {
      setFavorites([...favorites, user]);
    }
  }

  const value = { favorites, isFavorite, toggleFavorite };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

// Small helper so pages can write useFavorites() instead of useContext(...)
export function useFavorites() {
  return useContext(FavoritesContext);
}
