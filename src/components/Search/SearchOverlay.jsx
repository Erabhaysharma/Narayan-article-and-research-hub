import { useSearchContext } from "../../context/SearchContext";
import { useState } from "react";
import { FiArrowLeft, FiSearch } from "react-icons/fi";

const SearchOverlay = () => {
  const { isOpen, setIsOpen } = useSearchContext();
  const [query, setQuery] = useState("");

  if (!isOpen) return null;

  // 🔹 Styles
  const overlayStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%", 
    height: "100%",
    background: "rgba(0,0,0,0.15)",
    backdropFilter: "blur(8px)",
    zIndex: 999999,
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    paddingTop: "8px"
  };

  const barStyle = {
    width: "95%",
    maxWidth: "650px",
    background: "#f1f3f4",
    borderRadius: "30px",
    display: "flex",
    alignItems: "center",
    padding: "10px 14px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.15)"
  };

  const iconStyle = {
    fontSize: "20px",
    color: "#5f6368",
    cursor: "pointer"
  };

  const inputStyle = {
    flex: 1,
    margin: "0 10px",
    border: "none",
    outline: "none",
    background: "transparent",
    fontSize: "16px",
    color: "#202124"
  };

  // 🔹 Enter key search
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      console.log("Search:", query);
      // 👉 later connect API
    }
  };

  return (
    <div style={overlayStyle}>
      <div style={barStyle}>
        
        {/* 🔙 Back Arrow */}
        <FiArrowLeft
          style={iconStyle}
          onClick={() => setIsOpen(false)}
        />

        {/* 🔍 Input */}
        <input
          type="text"
          placeholder="Search or type web address"
          style={inputStyle}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
        />

        {/* 🔍 Search Icon */}
        <FiSearch style={iconStyle} />

      </div>
    </div>
  );
};

export default SearchOverlay;