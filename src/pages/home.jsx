import React from "react";
import Mainbody from "../components/mainbody";
import Sidebar from "../components/sidebar";

const HomePage = () => {
  const styles = {
    container: {
      
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      paddingTop: "70px"
    
    },
    mainSection: {
      display: "flex",
      flex: 1,
    },
    left: {
      flex:3,
      padding: "20px",
      boxSizing: "border-box",
      backgroundColor: "#f5f5f5",
    },
    right: {
      flex:1,
    
      boxSizing: "border-box",
      backgroundColor: "#f5f5f5"
      
    },
    footer: {
      padding: "15px",
      textAlign: "center",
      backgroundColor: "#222",
      color: "#fff",
    },
  };

  return (
    <div style={styles.container}>
      
      <div style={styles.mainSection} className="responsive">
        
        <div style={styles.left} className="left">
          <Mainbody/>
        </div>

        <div style={styles.right} className="right">
             <Sidebar/>
        </div>
     
      </div>

      <div style={styles.footer}>
        Footer
      </div>

      {/* Internal CSS for responsive */}
      <style>
        {`
          @media (max-width: 768px) {
            .responsive {
              flex-direction: column;
            }

            .right {
              order: -1;
              width: 100% !important;
              margine: auto
            }

            .left {
              width: 100% !important;
            }
          }
        `}
      </style>

    </div>
  );
};

export default HomePage;