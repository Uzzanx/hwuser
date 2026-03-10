import React, { useMemo, useState } from "react";
import { useUsers } from "../contexts/UsersContext";
import UserCard from "../components/UserCard";

export default function HomePage() {
  const { users, search, setSearch } = useUsers();
  const [maxAge, setMaxAge] = useState("");

  const filteredUsers = useMemo(() => {
    if (maxAge === "") return users;
    return users.filter((user) => user.age <= Number(maxAge));
  }, [users, maxAge]);

  return (
    <div className="page">
      <h1>Список пользователей</h1>

      <input
        type="text"
        placeholder="Поиск..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <input
        type="number"
        placeholder="Максимальный возраст"
        value={maxAge}
        onChange={(e) => setMaxAge(e.target.value)}
      />

      <div className="grid">
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user) => <UserCard key={user.id} user={user} />)
        ) : (
          <p>Пользователи не найдены</p>
        )}
      </div>
    </div>
  );
}