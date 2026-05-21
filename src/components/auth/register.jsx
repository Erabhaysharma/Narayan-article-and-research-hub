import { useContext, useState } from "react";
import API from "../../api/axios"; // 🔥 connect backend
import {AuthContext} from "../../context/AuthContext"

export default function Signup({ onSwitch, onSuccess }) {
  const{register}=useContext(AuthContext);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    terms: false,
  });

  const [error, setError] = useState("");

  // Handle input change
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.terms) {
      alert("You must agree to the Terms of Service.");
      return;
    }

    try {
      // 🔥 CALL FASTAPI REGISTER API
      await API.post("/auth/register", {
        email: form.email,
        password: form.password,
        full_name: form.fullName, // match backend field
      });

      onSuccess(); // success callback
    } catch (err) {
      setError(err.response?.data?.detail || "Registration failed");
    }
  };

  // Styles (UNCHANGED)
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

    checkboxLabel: {
      fontSize: "clamp(12px, 2.5vw, 14px)",
      marginTop: "10px",
      textAlign: "left",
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
      <h2 style={styles.heading}>Register</h2>

      <form onSubmit={handleSubmit}>
        <input
          style={styles.input}
          name="fullName"
          placeholder="Full Name"
          onChange={handleChange}
        />

        <input
          style={styles.input}
          name="email"
          placeholder="Email Address"
          onChange={handleChange}
        />

        <input
          style={styles.input}
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <label style={styles.checkboxLabel}>
          <input
            type="checkbox"
            name="terms"
            checked={form.terms}
            onChange={handleChange}
          />{" "}
          I agree to the Terms of Service
        </label>

        <button type="submit" style={styles.button}>
          Create Account
        </button>
      </form>

      {error && <p style={styles.error}>{error}</p>}

      <p style={styles.link} onClick={onSwitch}>
        Already have an account? Log In
      </p>
    </div>
  );
}