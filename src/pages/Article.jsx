import { useParams } from "react-router-dom";
import data from "../raw_data/post_data.json";

const Article = () => {
  const { id } = useParams();

  const article = data.articles.find(
    (a) => a.id === parseInt(id)
  );

  if (!article) return <h2>Article not found</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>{article.title}</h1>
      <img src={article.thumbnail} width="400" />
      <p>{article.content}</p>
    </div>
  );
};

export default Article;