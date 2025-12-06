import { Link, useNavigate } from 'react-router-dom';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div style={{
      maxWidth: '600px',
      margin: '4rem auto',
      padding: '3rem',
      backgroundColor: 'white',
      borderRadius: '12px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      textAlign: 'center'
    }}>
      <div style={{ fontSize: '6rem', marginBottom: '1rem' }}>🔍</div>
      <h1 style={{ 
        fontSize: '3rem', 
        color: '#667eea', 
        marginBottom: '1rem',
        fontWeight: '700'
      }}>
        404
      </h1>
      <h2 style={{ 
        fontSize: '1.5rem', 
        color: '#1a202c', 
        marginBottom: '1rem' 
      }}>
        Page Introuvable
      </h2>
      <p style={{ 
        color: '#718096', 
        marginBottom: '2rem',
        fontSize: '1.125rem'
      }}>
        Désolé, la page que vous recherchez n'existe pas ou a été déplacée.
      </p>
      
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
        <button
          onClick={() => navigate(-1)}
          style={{
            padding: '0.75rem 1.5rem',
            backgroundColor: 'transparent',
            color: '#667eea',
            border: '2px solid #667eea',
            borderRadius: '8px',
            fontSize: '1rem',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = '#f7fafc';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = 'transparent';
          }}
        >
          ← Retour
        </button>
        <Link 
          to="/"
          style={{
            padding: '0.75rem 1.5rem',
            backgroundColor: '#667eea',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '1rem',
            fontWeight: '600',
            textDecoration: 'none',
            display: 'inline-block',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = '#764ba2';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = '#667eea';
          }}
        >
          🏠 Accueil
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
