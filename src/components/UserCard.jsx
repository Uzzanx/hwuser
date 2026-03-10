import React from "react";
import { useFavorites } from "../contexts/FavoritesContext";

export default function UserCard({ user }) {
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  const favorite = isFavorite(user.id);

  return (
    <div className="card">
      <img src={user.image} alt={user.firstName} className="card__img" />

      <h3>
        {user.firstName} {user.lastName}
      </h3>

      <p>Age: {user.age}</p>
      <p>Email: {user.email}</p>
      <p>Phone: {user.phone}</p>
      <p>City: {user.address.city}</p>

      {favorite ? (
        <button onClick={() => removeFavorite(user.id)}>Удалить</button>
      ) : (
        <button onClick={() => addFavorite(user)}>Добавить</button>
      )}
    </div>
  );
}