import React, { useState } from "react";
import { FiFileText, FiEdit3 } from "react-icons/fi";
//import FileUploadForm from "./post_pdf";
import WriteHere from "./write_here";
import PostAsPdf from "./post_as_pdf";


const PostSelector = () => {
  const [active, setActive] = useState('pdf');


  const styles = {
    wrapper: {
      width: "100%",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      marginTop: "20px",
    },

    buttonContainer: {
      display: "flex",
      gap: "20px",
      flexWrap: "wrap",
      justifyContent: "center",
    },

    button: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      padding: "12px 18px",
      borderRadius: "10px",
      border: "1px solid #ddd",
      cursor: "pointer",
      fontSize: "15px",
      background: "#fff",
      transition: "all 0.3s",
      boxShadow: "0 2px 6px rgba(0,0,0,0.05)"
    },

    activeButton: {
      background:  "#003366",
      color: "#fff"
    },

    content: {
      width: "100%",
      maxWidth: "900px",
      marginTop: "30px"
    }
  };

  return (
    <div style={styles.wrapper}>
      
      <div style={styles.buttonContainer}>
        
        <button
          style={{
            ...styles.button,
            ...(active === "pdf" ? styles.activeButton : {})
          }}
          onClick={() => setActive("pdf")}
        >
          <FiFileText size={18} />
          Post as PDF
        </button>

        <button
          style={{
            ...styles.button,
            ...(active === "write" ? styles.activeButton : {})
          }}
          onClick={() => setActive("write")}
        >
          <FiEdit3 size={18} />
          Write Here
        </button>

      </div>

      <div style={styles.content}>
        {active === "pdf" && <PostAsPdf />}
        {active === "write" && <WriteHere />}
      </div>

    </div>
  );
};

export default PostSelector;