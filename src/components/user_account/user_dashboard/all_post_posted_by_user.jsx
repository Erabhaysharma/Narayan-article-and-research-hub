import React from "react";
import { FiTrash2, FiEdit } from "react-icons/fi";

const articles = [
  {
    id: 1,
    title: "How to Learn React Fast",
    description: "A complete beginner guide to mastering React step by step with practical examples.",
    thumbnail: "https://picsum.photos/200/120?1",
  },
  {
    id: 2,
    title: "Understanding JavaScript Closures",
    description: "Deep dive into closures with real-world use cases and interview questions.",
    thumbnail: "https://picsum.photos/200/120?2",
  },
  {
    id: 3,
    title: "CSS Grid vs Flexbox",
    description: "Learn when to use Grid and when Flexbox for modern responsive layouts.",
    thumbnail: "https://picsum.photos/200/120?3",
  },
];

export default function All_Post() {
  const styles = {
    container: {
      display: "flex",
      flexDirection: "column",
      gap: "12px",
      height: "100%",
      overflowY: "auto",
    },

    card: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      border: "1px solid #E9ECEF",
      borderRadius: "10px",
      padding: "12px",
      backgroundColor: "#FFFFFF",
      gap: "12px",
    },

    left: {
      width: "120px",
      height: "80px",
      borderRadius: "8px",
      overflow: "hidden",
      flexShrink: 0,
    },

    thumbnail: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
    },

    middle: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      gap: "6px",
    },

    title: {
      fontSize: "16px",
      fontWeight: "600",
      color: "#003366",
      margin: 0,
    },

    description: {
      fontSize: "13px",
      color: "#6C757D",
      margin: 0,
      display: "-webkit-box",
      WebkitLineClamp: 2,
      WebkitBoxOrient: "vertical",
      overflow: "hidden",
    },

    analyticsBtn: {
      marginTop: "6px",
      alignSelf: "flex-start",
      padding: "5px 10px",
      fontSize: "12px",
      border: "1px solid #003366",
      color: "#003366",
      backgroundColor: "#FFFFFF",
      borderRadius: "6px",
      cursor: "pointer",
    },

    right: {
      display: "flex",
      flexDirection: "column",
      gap: "8px",
      alignItems: "flex-end",
    },

    updateBtn: {
      backgroundColor: "#D4A017",
      color: "#FFFFFF",
      border: "none",
      padding: "6px",
      borderRadius: "6px",
      cursor: "pointer",
    },

    deleteBtn: {
      backgroundColor: "#DC3545",
      color: "#FFFFFF",
      border: "none",
      padding: "6px",
      borderRadius: "6px",
      cursor: "pointer",
    },
  };

  return (
    <div style={styles.container}>
      {articles.map((article) => (
        <div key={article.id} style={styles.card}>
          {/* Left - Thumbnail */}
          <div style={styles.left}>
            <img
              src={article.thumbnail}
              alt="thumbnail"
              style={styles.thumbnail}
            />
          </div>

          {/* Middle */}
          <div style={styles.middle}>
            <h3 style={styles.title}>{article.title}</h3>
            <p style={styles.description}>{article.description}</p>
            <button style={styles.analyticsBtn}>Analytics</button>
          </div>

          {/* Right */}
          <div style={styles.right}>
            <button style={styles.updateBtn}>
              <FiEdit />
            </button>
            <button style={styles.deleteBtn}>
              <FiTrash2 />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
