import { Outlet, NavLink } from 'react-router-dom';
import articles from '../data/articles';

const Articles = () => {
  return (
    <div style={{ 
      display: 'flex', 
      gap: '2rem',
      backgroundColor: 'white',
      borderRadius: '12px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      overflow: 'hidden',
      minHeight: '600px'
    }}>
      {/* Colonne gauche : liste d'articles */}
      <div style={{ 
        flex: '0 0 350px', 
        borderRight: '1px solid #e2e8f0',
        padding: '1.5rem',
        backgroundColor: '#f7fafc',
        overflowY: 'auto',
        maxHeight: '600px'
      }}>
        <h2 style={{ 
          color: '#667eea', 
          marginBottom: '1.5rem',
          fontSize: '1.5rem',
          fontWeight: '700'
        }}>
          Articles Section
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {articles.map((article) => (
            <NavLink 
              key={article.id}
              to={`/articles/${article.id}`}
              style={({ isActive }) => ({
                textDecoration: 'none',
                padding: '1rem',
                borderRadius: '8px',
                backgroundColor: isActive ? '#667eea' : 'white',
                color: isActive ? 'white' : '#1a202c',
                border: isActive ? 'none' : '1px solid #e2e8f0',
                transition: 'all 0.3s ease',
                display: 'block',
                boxShadow: isActive ? '0 4px 12px rgba(102, 126, 234, 0.3)' : '0 2px 4px rgba(0,0,0,0.05)'
              })}
              onMouseEnter={(e) => {
                if (!e.currentTarget.classList.contains('active')) {
                  e.currentTarget.style.backgroundColor = '#edf2f7';
                  e.currentTarget.style.transform = 'translateX(4px)';
                }
              }}
              onMouseLeave={(e) => {
                if (!e.currentTarget.classList.contains('active')) {
                  e.currentTarget.style.backgroundColor = 'white';
                  e.currentTarget.style.transform = 'translateX(0)';
                }
              }}
            >
              <div style={{ 
                fontSize: '0.875rem', 
                fontWeight: '600',
                marginBottom: '0.25rem'
              }}>
                {article.titre}
              </div>
              <div style={{ 
                fontSize: '0.75rem',
                opacity: 0.8
              }}>
                {article.contenu.slice(0, 50)}...
              </div>
            </NavLink>
          ))}
        </div>
      </div>
      
      {/* Colonne droite : détail via Outlet */}
      <div style={{ 
        flex: 1,
        padding: '2rem',
        overflowY: 'auto',
        maxHeight: '600px'
      }}>
        <Outlet />
      </div>
    </div>
  );
};

export default Articles;
