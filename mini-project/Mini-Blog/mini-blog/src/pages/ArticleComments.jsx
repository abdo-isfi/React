import { useParams, Link } from 'react-router-dom';

const fakeComments = {
  1: ["Super article !", "Très clair, merci.", "J'ai beaucoup appris."],
  2: ["J'ai enfin compris les routes dynamiques.", "Excellent tutoriel !"],
  3: ["React Router est vraiment puissant.", "Merci pour ce guide complet."],
  4: ["Très utile pour mon projet.", "Bien expliqué !"],
  5: ["J'adore React Router maintenant.", "Merci !"],
};

const ArticleComments = () => {
  const { id } = useParams();
  const comments = fakeComments[id] || [];
  
  return (
    <div>
      <h1>Commentaires pour l'article {id}</h1>
      
      {comments.length === 0 ? (
        <p>Aucun commentaire pour l'instant.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {comments.map((comment, index) => (
            <li 
              key={index}
              style={{
                padding: '1rem',
                marginBottom: '0.5rem',
                backgroundColor: '#f5f5f5',
                borderRadius: '5px'
              }}
            >
              {comment}
            </li>
          ))}
        </ul>
      )}
      
      <Link 
        to={`/articles/${id}`}
        style={{
          padding: '8px 16px',
          backgroundColor: '#333',
          color: 'white',
          textDecoration: 'none',
          borderRadius: '5px',
          display: 'inline-block',
          marginTop: '1rem'
        }}
      >
        Retour à l'article
      </Link>
    </div>
  );
};

export default ArticleComments;

