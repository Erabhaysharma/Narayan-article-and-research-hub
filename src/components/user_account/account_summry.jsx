import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FiFileText, FiHeart, FiBookmark, FiClock } from "react-icons/fi";

// ✅ renamed to avoid conflict
const dummyUser = {
  name: "ABHAY kumar sharma",
  username: "sharma123",
  profilePic: "https://i.pravatar.cc/150?img=3",
  posts: 12,
  saved: 8,
  liked: 25,
  readLater: 5,
};

const UserSummary = ({ user }) => {

  // ✅ fallback (IMPORTANT)
  const safeUser = user || dummyUser;

  const navigate = useNavigate();
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div
      style={styles.container}
      onClick={() => navigate("/dashboard")}
    >
      <div style={styles.row}>
        
        {/* Profile */}
        <div style={styles.profile}>
          <img
            src={safeUser.profilePic}
            alt="profile"
            style={styles.profilePic(isMobile)}
          />
          <p style={styles.name(isMobile)}>{safeUser.name}</p>
        </div>

        {/* Stats */}
        <div style={styles.statBox}>
          <FiFileText size={isMobile ? 14 : 20} />
          <p style={styles.count}>{safeUser.posts}</p>
          <span style={styles.label(isMobile)}>Posts</span>
        </div>

        <div style={styles.statBox}>
          <FiHeart size={isMobile ? 14 : 20} />
          <p style={styles.count}>{safeUser.liked}</p>
          <span style={styles.label(isMobile)}>Liked</span>
        </div>

        <div style={styles.statBox}>
          <FiClock size={isMobile ? 14 : 20} />
          <p style={styles.count}>{safeUser.readLater}</p>
          <span style={styles.label(isMobile)}>Read Later</span>
        </div>

        <div style={styles.statBox}>
          <FiBookmark size={isMobile ? 14 : 20} />
          <p style={styles.count}>{safeUser.saved}</p>
          <span style={styles.label(isMobile)}>Saved</span>
        </div>

      </div>
    </div>
  );
};

const styles = {
  container: {
    background: "#fff",
    padding: "10px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
    marginBottom: "20px",
    cursor: "pointer",
    transition: "transform 0.2s",
  },

  row: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },

  profile: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },

  profilePic: (isMobile) => ({
    width: isMobile ? "45px" : "60px",
    height: isMobile ? "45px" : "60px",
    borderRadius: "50%",
  }),

  name: (isMobile) => ({
    fontSize: isMobile ? "11px" : "14px",
    marginTop: "4px",
  }),

  stats: (isMobile) => ({
    display: "flex",
    gap: isMobile ? "12px" : "25px",
  }),

  statBox: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    fontSize: "11px",
  },

  count: {
    margin: "2px 0",
    fontWeight: "600",
    fontSize: "12px",
  },

  label: (isMobile) => ({
    fontSize: isMobile ? "9px" : "11px",
    color: "#7f8c8d",
    textAlign: "center",
  }),
};

export default UserSummary;