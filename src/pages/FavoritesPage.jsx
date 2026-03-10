import React from "react";
import { useFavorites } from "../contexts/FavoritesContext";
import UserCard from "../components/UserCard";

export default function FavoritesPage() {
  const { favorites } = useFavorites();

  return (
    <div className="page">
      <h1>Избранные пользователи</h1>

      <div className="grid">
        {favorites.length > 0 ? (
          favorites.map((user) => <UserCard key={user.id} user={user} />)
        ) : (
          <p>Избранных пока нет</p>
        )}
      </div>
    </div>
  );
}