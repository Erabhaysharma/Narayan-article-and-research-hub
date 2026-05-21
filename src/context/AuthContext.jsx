import { useState, createContext } from "react"; // ✅ createContext imported

export const AuthContext = createContext(); // ✅ actual context object — NOT a component

export const AuthProvider = ({ children }) => { // ✅ provider is separate
  const [user, setUser] = useState(null);

  const login = async (data) => {
    const res = await API.post("/auth/login", data);
    localStorage.setItem("token", res.data.access_token);
    setUser(res.data.user);
  };

  const register = async (data) => {
    const res = await API.post("/auth/register", data);
    localStorage.setItem("token", res.data.access_token);
    setUser(res.data.user);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};