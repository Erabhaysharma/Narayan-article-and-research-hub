import React from "react";


const WriteArticleHeader = () => {
  return (
    <div style={styles.container}>
      
      {/* Heading */}
      <div style={styles.headingWrapper}>
        <h1 style={styles.heading}>Welcome to Narayan Article & Research Hub</h1>

        <div style={styles.subHeadingRow}>
          <span style={styles.line}></span>
          <p style={styles.subHeading}>We Think Freely And Write Fearlessly</p>
          <span style={styles.line}></span>
        </div>
      </div>

     

      {/* Hover Effect CSS */}
      <style>
        {`
          @media (max-width: 768px) {
            .grid-responsive {
              flex-direction: column;
            }

            h1 {
              font-size: 24px !important;
            }

            h2 {
              font-size: 18px !important;
            }

            p {
              font-size: 12px !important;
            }
         
        `}
      </style>
    </div>
  );
};

const styles = {
  container: {
    width:"100vw",
    padding: "10px",
    boxSizing: "border-box",
    marginTop: "60px",   
    background: "linear-gradient(to right, #f5f5f5, #eaeaea)",
  },
  headingWrapper: {
    textAlign: "center",
    marginBottom: "30px",
  },
  heading: {
    fontSize: "32px",
    fontWeight: "bold",
    marginBottom: "12px",
    color: "#2c3e50",
  },
  subHeadingRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
  },
  subHeading: {
    color: "#7f8c8d",
    fontSize: "14px",
  },
  line: {
    height: "1px",
    width: "50px",
    backgroundColor: "#ccc",
  },
};

export default WriteArticleHeader;