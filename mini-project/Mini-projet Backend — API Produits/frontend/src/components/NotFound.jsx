import './NotFound.css';

function NotFound() {
  return (
    <div className="not-found-container">
      <div className="not-found-content">
        <div className="error-code">404</div>
        <h1 className="error-title">Page Non Trouvée</h1>
        <p className="error-message">
          Désolé, la page que vous recherchez n&apos;existe pas ou a été déplacée.
        </p>
        <div className="error-illustration">
          <span className="emoji">🔍</span>
          <span className="emoji">📦</span>
          
          <span className="emoji">❌</span>
        </div>
        <a href="/" className="btn-home">
          ← Retour à l&apos;accueil
        </a>
      </div>
    </div>
  );
}

export default NotFound;
