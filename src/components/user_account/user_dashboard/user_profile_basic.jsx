import React, { useState } from "react";
import { FiChevronDown, FiUsers } from "react-icons/fi";

export default function User_Basic() {
  const [expanded, setExpanded] = useState(false);

  const styles = {
    container: {
      width: "25vw",
      height: "100vh",
      backgroundColor: "#FFFFFF",
      borderRight: "1px solid #E9ECEF",
      display: "flex",
      flexDirection: "column",
      justifyContent: "space-between",
      padding: "14px",
      boxSizing: "border-box",
    },
    title: {
      color: "#003366",
      fontWeight: "600",
      fontSize: "16px",
      marginBottom: "12px",
    },
    profileRow: {
      display: "flex",
      gap: "20px",
      alignItems: "center",
      marginBottom: "12px",
    },
    avatar: {
      width: "60px",
      height: "60px",
      borderRadius: "50%",
      border: "2px solid #E9ECEF",
    },
    textPrimary: {
      color: "#003366",
      fontSize: "14px",
      fontWeight: "500",
    },
    textSecondary: {
      color: "#6C757D",
      fontSize: "12px",
    },
    readerRow: {
      display: "flex",
      alignItems: "center",
      gap: "6px",
      marginTop: "4px",
      color: "#007FFF",
      fontSize: "12px",
    },
    expandable: {
      border: "1px solid #E9ECEF",
      padding: "8px",
      cursor: "pointer",
      fontSize: "13px",
      color: "#003366",
      marginBottom: "30px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    },
    buttonRow: {
      display: "flex",
      gap: "20px",
      marginTop: "8px",
    },
    editBtn: {
      flex: 1,
      border: "1px solid #E9ECEF",
      backgroundColor: "#FFFFFF",
      color: "#003366",
      fontSize: "13px",
      padding: "6px",
      cursor: "pointer",
    },
    addBtn: {
      flex: 1,
      backgroundColor: "#D4A017",
      color: "#FFFFFF",
      fontSize: "13px",
      padding: "6px",
      border: "none",
      borderRadius: "6px",
      cursor: "pointer",
    },
    logoutBtn: {
      backgroundColor: "#003366",
      color: "#FFFFFF",
      fontSize: "13px",
      padding: "8px",
      border: "none",
      borderRadius: "6px",
      cursor: "pointer",
      marginTop: "10px",
    },
  };

  return (
    <div style={styles.container}>
      <div>
        <div style={styles.title}>My Account</div>

        <div style={styles.profileRow}>
          <div style={styles.avatar}></div>
          <div>
            <div style={styles.textPrimary}>@username</div>
            <div style={styles.textPrimary}>Full Name</div>

            {/* Total Readers */}
            <div style={styles.readerRow}>
              <FiUsers />
              <span>120 Readers</span>
            </div>

            <div style={styles.textSecondary}>Thought / Bio</div>
          </div>
        </div>

        <div
          style={styles.expandable}
          onClick={() => setExpanded(!expanded)}
        >
          <span>Expand Info (Education / Profession)</span>
          <FiChevronDown />
        </div>

        {expanded && (
          <div style={styles.textSecondary}>
            <div>Education: B.Tech</div>
            <div>Profession: Developer</div>
          </div>
        )}

        <div style={styles.buttonRow}>
          <button style={styles.editBtn}>Edit</button>
          <button style={styles.addBtn}>Add Post</button>
        </div>
      </div>

      <button style={styles.logoutBtn}>Logout</button>
    </div>
  );
}
