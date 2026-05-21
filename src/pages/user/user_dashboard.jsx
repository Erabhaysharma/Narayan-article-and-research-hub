import React from "react";
import User_Basic from "../../components/user_account/user_dashboard/user_profile_basic";
import All_Post from "../../components/user_account/user_dashboard/all_post_posted_by_user";
import Impression from "../../components/user_account/user_dashboard/account_impresson&post_impression";
import Post_Progress from "../../components/user_account/user_dashboard/post_progress_graphs";
import Saved_Liked from "../../components/user_account/user_dashboard/saved_liked_post";

const Dashboard = () => {
  return (
    <div style={styles.container}>
      
      {/* LEFT - 20% */}
      <div style={styles.sidebar}>
        <User_Basic/>
      </div>

      {/* RIGHT - 80% */}
      <div style={styles.main}>

        {/* TOP - 40% */}
        <div style={styles.topSection}>

          <div style={styles.box}>

            <Impression/>
          </div>
          <div style={styles.box}>

            <Saved_Liked/>

          </div>
          <div style={styles.box}>

            <Post_Progress/>


          </div>

        </div>

        {/* BOTTOM - 60% */}
        <div style={styles.bottomSection}>
          <All_Post/>
        </div>

      </div>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    height: "100vh",
    width:"100vw"
  },

  sidebar: {
    width: "25vw",
    background: "#1e1e2f",
    color: "white",
  
  },

  main: {
    width: "80%",
    display: "flex",
    flexDirection: "column",
  },

  topSection: {
    height: "40%",
    display: "flex",
  },

  box: {
    flex: 1,
    border: "1px solid #ccc",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "24px",
  },

  bottomSection: {
    height: "60%",
    borderTop: "2px solid #ccc",
    padding: "20px",
  },
};

export default Dashboard;