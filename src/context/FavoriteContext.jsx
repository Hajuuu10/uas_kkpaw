import { createContext, useContext, useEffect, useState } from "react";

const FavoriteContext = createContext();

export function FavoriteProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(data);
  }, []);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const addFavorite = (meal) => {
    const exist = favorites.find((item) => item.idMeal === meal.idMeal);

    if (exist) return false;

    setFavorites([
      ...favorites,
      {
        ...meal,
        personalRating: "",
        note: "",
      },
    ]);

    return true;
  };

  const removeFavorite = (idMeal) => {
    setFavorites(favorites.filter((item) => item.idMeal !== idMeal));
  };

  const updateFavorite = (idMeal, rating, note) => {
    setFavorites(
      favorites.map((item) =>
        item.idMeal === idMeal
          ? {
              ...item,
              personalRating: rating,
              note: note,
            }
          : item,
      ),
    );
  };

  return (
    <FavoriteContext.Provider
      value={{
        favorites,
        addFavorite,
        removeFavorite,
        updateFavorite,
      }}
    >
      {children}
    </FavoriteContext.Provider>
  );
}

export function useFavorite() {
  return useContext(FavoriteContext);
}
