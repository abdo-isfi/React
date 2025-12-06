import { useParams, Link } from 'react-router-dom';

const ArticleComments = () => {
  const { id } = useParams();
  
  return (
    <div>
      <h1>Comments for Article {id}</h1>
      <p>Comments section for article {id}.</p>
      <Link to={`/articles/${id}`}>Back to Article</Link>
    </div>
  );
};

export default ArticleComments;
