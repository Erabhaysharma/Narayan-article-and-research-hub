import { useState } from "react";
//import usersData from "../raw_data/user.json";

import user from "../raw_data/user.json"

export default function useAuth() {
  const [users, setUsers] = useState(user);
  const [currentUser, setCurrentUser] = useState(null);
  const [error, setError] = useState("");

  const register = (newUser) => {
    const exists = users.find(u => u.email === newUser.email);
    if (exists) {
      setError("User already registered. Please login.");
      return false;
    }
    setUsers([...users, { ...newUser, id: Date.now() }]);
    setCurrentUser(newUser);
    setError("");
    return true;
  };

  const login = (email, password) => {
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
      setError("Invalid user or you are not registered.");
      return false;
    }
    setCurrentUser(user);
    setError("");
    return true;
  };

  return { users, currentUser, error, register, login };
}