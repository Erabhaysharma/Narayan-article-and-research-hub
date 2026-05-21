import React from "react";
import WriteArticleHeader from "../components/write_article_parts/top_nav";
import PostSelector from "../components/write_article_parts/top_button"

const WriteNewArticle = () => {

  const styles = {
    container:{
      background: "linear-gradient(to right, #f5f5f5, #eaeaea)",
    }
  };

  return (
    <div style={styles.container}>
      <WriteArticleHeader />
      <div>
        <PostSelector/>
      </div>
    </div>
    
  );
};

export default WriteNewArticle;