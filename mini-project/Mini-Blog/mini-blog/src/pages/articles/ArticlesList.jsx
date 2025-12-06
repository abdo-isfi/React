import { Link } from 'react-router-dom';

const ArticlesList = () => {
  return (
    <div>
      <h1>Articles List</h1>
      <ul>
        <li><Link to="/articles/1">Article 1</Link></li>
        <li><Link to="/articles/2">Article 2</Link></li>
        <li><Link to="/articles/3">Article 3</Link></li>
      </ul>
    </div>
  );
};

export default ArticlesList;
