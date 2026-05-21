import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useauth"
import Login from "../components/auth/login";
import Signup from "../components/auth/register";

export default function Auth() {
  const auth = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  const handleSuccess = () => {
    navigate("/"); // redirect to Home
  };

  const wrapperStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    width:"100vw",
    backgroundImage: "url('https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d3JpdGluZ3xlbnwwfHwwfHx8MA%3D%3D')", // <-- add your image path here
    backgroundSize: "cover",
    backgroundPosition: "center",
     backgroundRepeat: "no-repeat",
  };

  return (
    <div style={wrapperStyle}>
      {isLogin ? (
        <Login onSwitch={() => setIsLogin(false)} auth={auth} onSuccess={handleSuccess} />
      ) : (
        <Signup onSwitch={() => setIsLogin(true)} auth={auth} onSuccess={handleSuccess} />
      )}
    </div>
  );
}