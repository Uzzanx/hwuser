import React, { createContext, useContext, useEffect, useState } from "react";

const UsersContext = createContext();

export function UsersProvider({ children }) {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchUsers();
  }, [search]);

async function fetchUsers() {
  let url = "https://dummyjson.com/users";

  if (search.trim() !== "") {
    url = `https://dummyjson.com/users/search?q=${search}`;
  }

  const res = await fetch(url);
  const data = await res.json();

  setUsers(data.users);
}

  return (
    <UsersContext.Provider value={{ users, search, setSearch }}>
      {children}
    </UsersContext.Provider>
  );
}

export function useUsers() {
  return useContext(UsersContext);
}