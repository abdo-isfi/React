import { useParams, Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import articles from '../data/articles';

const Article = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showFull, setShowFull] = useState(false);
  
  const article = articles.find(a => a.id === parseInt(id));
  
  if (!article) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem' }}>
        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>❌</div>
        <h2 style={{ color: '#e53e3e', marginBottom: '1rem' }}>Article introuvable</h2>
        <p style={{ color: '#718096', marginBottom: '2rem' }}>
          L'article demandé n'existe pas.
        </p>
        <button 
          onClick={() => navigate('/articles', { replace: true })}
          style={{
            padding: '0.75rem 1.5rem',
            backgroundColor: '#667eea',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '1rem',
            fontWeight: '600',
            cursor: 'pointer'
          }}
        >
          ← Retour aux articles
        </button>
      </div>
    );
  }
  
  const isLong = article.contenu.length > 200;
  const displayContent = showFull || !isLong 
    ? article.contenu 
    : article.contenu.slice(0, 200) + '...';
  
  return (
    <div>
      <div style={{
        display: 'inline-block',
        padding: '0.5rem 1rem',
        backgroundColor: '#edf2f7',
        borderRadius: '6px',
        fontSize: '0.875rem',
        color: '#667eea',
        fontWeight: '600',
        marginBottom: '1rem'
      }}>
        Article #{id}
      </div>
      
      <h1 style={{ 
        color: '#1a202c', 
        marginBottom: '1.5rem',
        fontSize: '2rem',
        lineHeight: '1.2'
      }}>
        {article.titre}
      </h1>
      
      <div style={{
        padding: '1.5rem',
        backgroundColor: '#f7fafc',
        borderRadius: '8px',
        marginBottom: '1.5rem',
        border: '1px solid #e2e8f0'
      }}>
        <p style={{ 
          lineHeight: '1.8', 
          color: '#4a5568',
          margin: 0,
          fontSize: '1.05rem'
        }}>
          {displayContent}
        </p>
      </div>
      
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        {isLong && !showFull && (
          <button 
            onClick={() => setShowFull(true)}
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: '#667eea',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#764ba2'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#667eea'}
          >
            📖 Lire plus
          </button>
        )}
        
        <Link 
          to={`/articles/${id}/comments`}
          style={{
            padding: '0.75rem 1.5rem',
            backgroundColor: '#48bb78',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '8px',
            fontSize: '1rem',
            fontWeight: '600',
            display: 'inline-block',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => e.target.style.backgroundColor = '#38a169'}
          onMouseLeave={(e) => e.target.style.backgroundColor = '#48bb78'}
        >
          💬 Voir les commentaires
        </Link>
      </div>
    </div>
  );
};

export default Article;
