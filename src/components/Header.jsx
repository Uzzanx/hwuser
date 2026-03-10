import React from "react";
import { Link } from "react-router-dom";
import { useFavorites } from "../contexts/FavoritesContext";

export default function Header() {
  const { favorites } = useFavorites();

  return (
    <div className="header">
      <h2>Users App</h2>

      <div className="header__links">
        <Link to="/">Главная</Link>
        <Link to="/favorites">
          Избранные ({favorites.length})
        </Link>
      </div>
    </div>
  );
}