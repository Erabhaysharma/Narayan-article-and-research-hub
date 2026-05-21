import { useState, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

export default function Login({ onSwitch }) { // ✅ accept onSwitch prop

  const { login } = useContext(AuthContext);

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState(null); // ✅ local error state

  // ✅ handleChange now defined
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await login(form);
      alert("Login successful");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed"); // ✅ catch errors
    }
  };

  const styles = {
    container: {
      width: "100%",
      maxWidth: "420px",
      padding: "clamp(40px, 5vw, 40px)",
      background: "rgba(255, 255, 255, 0.95)",
      borderRadius: "12px",
      boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
      display: "flex",
      flexDirection: "column",
      textAlign: "center",
      fontFamily: "Arial, sans-serif",
    },
    heading: {
      marginBottom: "clamp(15px, 3vw, 25px)",
      fontSize: "clamp(20px, 5vw, 28px)",
    },
    input: {
      width: "100%",
      margin: "clamp(8px, 2vw, 14px) 0",
      padding: "clamp(10px, 2.5vw, 14px)",
      borderRadius: "8px",
      border: "1px solid #ccc",
      fontSize: "clamp(14px, 2.5vw, 16px)",
    },
    button: {
      width: "100%",
      marginTop: "clamp(15px, 3vw, 25px)",
      padding: "clamp(12px, 3vw, 16px)",
      background: "#d8a34d",
      color: "#000",
      border: "none",
      borderRadius: "8px",
      fontWeight: "bold",
      fontSize: "clamp(14px, 2.5vw, 16px)",
      cursor: "pointer",
    },
    error: {
      color: "red",
      fontSize: "clamp(12px, 2.5vw, 14px)",
      marginTop: "10px",
    },
    link: {
      marginTop: "15px",
      fontSize: "clamp(12px, 2.5vw, 14px)",
      color: "#333",
      cursor: "pointer",
      textDecoration: "underline",
    },
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Login</h2>

      <form onSubmit={handleSubmit}>
        <input
          style={styles.input}
          name="email"
          placeholder="Email Address"
          onChange={handleChange} // ✅ now defined
        />
        <input
          style={styles.input}
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange} // ✅ now defined
        />
        <button type="submit" style={styles.button}>
          Login
        </button>
      </form>

      {error && <p style={styles.error}>{error}</p>} {/* ✅ use local error state */}

      <p style={styles.link} onClick={onSwitch}> {/* ✅ onSwitch from props */}
        Don't have an account? Register
      </p>
    </div>
  );
}