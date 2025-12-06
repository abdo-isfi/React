import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Bienvenue sur le Mini-Blog</h1>
      <p>
        Il s'agit d'une démo pour apprendre React Router et Redux Toolkit. 
        Ce projet illustre les concepts de routing, routes imbriquées, routes protégées, 
        et la gestion d'état global avec Redux.
      </p>
      <button 
        onClick={() => navigate('/articles')}
        style={{
          padding: '10px 20px',
          fontSize: '16px',
          backgroundColor: '#333',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer'
        }}
      >
        Voir les articles
      </button>
    </div>
  );
};

export default Home;

