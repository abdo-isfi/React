import { useParams, Link } from 'react-router-dom';

const ArticleDetail = () => {
  const { id } = useParams();
  
  return (
    <div>
      <h1>Article {id}</h1>
      <p>This is the detailed view of article {id}.</p>
      <Link to={`/articles/${id}/comments`}>View Comments</Link>
    </div>
  );
};

export default ArticleDetail;
