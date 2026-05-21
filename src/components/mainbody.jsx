import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import data from "../raw_data/post_data.json";
import UserSummary from "./user_account/account_summry";

const Mainbody = () => {
  const user = {
    name: "ABHAY kumar sharma",
    username: "sharma123",
    profilePic: "https://i.pravatar.cc/150?img=3",
    posts: 12,
    saved: 8,
    liked: 25,
    readLater: 5,
  };

  const navigate = useNavigate();

  const articles = data.articles.filter(
    (article) => article.status === "published"
  );

  // Track liked and saved state per article id
  const [likedMap, setLikedMap] = useState({});
  const [savedMap, setSavedMap] = useState({});

  const handleLike = (id) => {
    setLikedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSave = (id) => {
    setSavedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div style={styles.container}>
      <UserSummary user={user} />
    

      <div style={styles.grid}>
        {articles.map((article) => {
          const liked = !!likedMap[article.id];
          const saved = !!savedMap[article.id];

          return (
            <div
              key={article.id}
              style={styles.card}
              onClick={() => navigate(`/article/${article.id}`)}
            >
              {/* Image + Author Chip */}
              <div style={styles.imageWrapper}>
                <img
                  src={article.thumbnail}
                  alt={article.title}
                  style={styles.image}
                  className="zoom-image"
                />

                {/* Author chip — top left over image */}
                <div style={styles.authorChip}>
                  <img
                    src={article.author?.avatar || "https://i.pravatar.cc/48?img=1"}
                    alt={article.author?.name}
                    style={styles.authorAvatar}
                  />
                  <span style={styles.authorName}>
                    {article.author?.name || "Unknown"}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div style={styles.cardContent}>

                {/* Category Badge */}
                {article.category && (
                  <span style={styles.categoryBadge}>
                    {article.category}
                  </span>
                )}

                <h2 style={styles.cardTitle}>{article.title}</h2>
                <p style={styles.cardText}>{article.content}</p>

                {/* Footer: read time + Like/Save */}
                <div style={styles.cardFooter}>
                  <span style={styles.readTime}>
                    {article.readTime ? `${article.readTime} min read` : ""}
                  </span>

                  <div style={styles.actions}>

                    {/* Like Button */}
                    <button
                      style={{
                        ...styles.actionBtn,
                        background: liked ? "#FCEBEB" : "none",
                        color: liked ? "#A32D2D" : "#9ca3af",
                        borderColor: liked ? "#F09595" : "#e5e7eb",
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleLike(article.id);
                      }}
                    >
                      <svg
                        width="14" height="14"
                        viewBox="0 0 24 24"
                        fill={liked ? "currentColor" : "none"}
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                      </svg>
                      <span>{(article.likes || 0) + (liked ? 1 : 0)}</span>
                    </button>

                    {/* Save Button */}
                    <button
                      style={{
                        ...styles.actionBtn,
                        background: saved ? "#E6F1FB" : "none",
                        color: saved ? "#185FA5" : "#9ca3af",
                        borderColor: saved ? "#85B7EB" : "#e5e7eb",
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSave(article.id);
                      }}
                    >
                      <svg
                        width="14" height="14"
                        viewBox="0 0 24 24"
                        fill={saved ? "currentColor" : "none"}
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                      </svg>
                    </button>

                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        .zoom-image {
          transition: transform 0.4s ease;
        }
        .zoom-image:hover {
          transform: scale(1.05);
        }
        @media (max-width: 768px) {
          .grid-responsive {
            flex-direction: column;
          }
          h1 { font-size: 24px !important; }
          h2 { font-size: 18px !important; }
          p  { font-size: 12px !important; }
        }
      `}</style>
    </div>
  );
};

const styles = {
  container: {
    padding: "10px",
    boxSizing: "border-box",
  },
  grid: {
    display: "flex",
    gap: "5px",
    flexWrap: "wrap",
  },
  card: {
    flex: "1 1 45%",
    minWidth: "280px",
    backgroundColor: "#fff",
    borderRadius: "8px",
    overflow: "hidden",
    boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
    transition: "box-shadow 0.3s ease",
    cursor: "pointer",
  },

  // Image section
  imageWrapper: {
    width: "100%",
    height: "130px",
    overflow: "hidden",
    position: "relative",       // needed for absolute author chip
  },
  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },

  // Author chip overlay
  authorChip: {
    position: "absolute",
    top: "10px",
    left: "10px",
    display: "flex",
    alignItems: "center",
    gap: "7px",
    background: "rgba(0,0,0,0.45)",
    backdropFilter: "blur(6px)",
    borderRadius: "20px",
    padding: "4px 10px 4px 6px",
  },
  authorAvatar: {
    width: "24px",
    height: "24px",
    borderRadius: "50%",
    objectFit: "cover",
    border: "1.5px solid rgba(255,255,255,0.5)",
    flexShrink: 0,
  },
  authorName: {
    fontSize: "12px",
    color: "#fff",
    fontWeight: 500,
    whiteSpace: "nowrap",
  },

  // Card body
  cardContent: {
    padding: "12px",
  },
  categoryBadge: {
    display: "inline-block",
    fontSize: "11px",
    fontWeight: 500,
    background: "#E6F1FB",
    color: "#185FA5",
    borderRadius: "4px",
    padding: "3px 8px",
    marginBottom: "8px",
    letterSpacing: "0.02em",
  },
  cardTitle: {
    fontSize: "20px",
    marginBottom: "8px",
    color: "#2c3e50",
  },
  cardText: {
    fontSize: "14px",
    color: "#7f8c8d",
    marginBottom: "12px",
  },

  // Footer
  cardFooter: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    borderTop: "0.5px solid #e5e7eb",
    paddingTop: "10px",
  },
  readTime: {
    fontSize: "12px",
    color: "#9ca3af",
  },
  actions: {
    display: "flex",
    alignItems: "center",
    gap: "4px",
  },
  actionBtn: {
    display: "flex",
    alignItems: "center",
    gap: "5px",
    border: "0.5px solid #e5e7eb",
    borderRadius: "20px",
    padding: "5px 10px",
    cursor: "pointer",
    fontSize: "12px",
    transition: "all 0.15s",
    outline: "none",
  },
};

export default Mainbody;