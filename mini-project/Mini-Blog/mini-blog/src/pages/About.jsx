const About = () => {
  return (
    <div style={{
      maxWidth: '800px',
      margin: '0 auto',
      padding: '2rem',
      backgroundColor: 'white',
      borderRadius: '12px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    }}>
      <h1 style={{ color: '#667eea', marginBottom: '1.5rem' }}>À propos du Mini-Blog</h1>
      
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', color: '#1a202c', marginBottom: '1rem' }}>
          Objectif Pédagogique
        </h2>
        <p style={{ lineHeight: '1.8', color: '#4a5568' }}>
          Ce projet Mini-Blog a été conçu comme une démonstration complète des concepts 
          fondamentaux de React Router et Redux Toolkit. Il illustre les meilleures pratiques 
          de développement d'applications React modernes avec une gestion d'état centralisée 
          et un système de navigation robuste.
        </p>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', color: '#1a202c', marginBottom: '1rem' }}>
          Technologies Utilisées
        </h2>
        <ul style={{ lineHeight: '1.8', color: '#4a5568', paddingLeft: '1.5rem' }}>
          <li><strong>React 19</strong> - Bibliothèque UI moderne</li>
          <li><strong>React Router DOM</strong> - Navigation et routing</li>
          <li><strong>Redux Toolkit</strong> - Gestion d'état globale</li>
          <li><strong>Vite</strong> - Build tool ultra-rapide</li>
        </ul>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', color: '#1a202c', marginBottom: '1rem' }}>
          Fonctionnalités Clés
        </h2>
        <div style={{ display: 'grid', gap: '1rem' }}>
          <div style={{ 
            padding: '1rem', 
            backgroundColor: '#f7fafc', 
            borderRadius: '8px',
            borderLeft: '4px solid #667eea'
          }}>
            <strong style={{ color: '#667eea' }}>Routes Imbriquées</strong>
            <p style={{ margin: '0.5rem 0 0 0', color: '#4a5568' }}>
              Navigation hiérarchique avec layouts partagés
            </p>
          </div>
          <div style={{ 
            padding: '1rem', 
            backgroundColor: '#f7fafc', 
            borderRadius: '8px',
            borderLeft: '4px solid #764ba2'
          }}>
            <strong style={{ color: '#764ba2' }}>Routes Protégées</strong>
            <p style={{ margin: '0.5rem 0 0 0', color: '#4a5568' }}>
              Authentification et contrôle d'accès par rôle
            </p>
          </div>
          <div style={{ 
            padding: '1rem', 
            backgroundColor: '#f7fafc', 
            borderRadius: '8px',
            borderLeft: '4px solid #667eea'
          }}>
            <strong style={{ color: '#667eea' }}>Navigation Conditionnelle</strong>
            <p style={{ margin: '0.5rem 0 0 0', color: '#4a5568' }}>
              Interface adaptative selon l'état d'authentification
            </p>
          </div>
        </div>
      </div>

      <div style={{
        padding: '1.5rem',
        backgroundColor: '#edf2f7',
        borderRadius: '8px',
        marginTop: '2rem'
      }}>
        <p style={{ margin: 0, color: '#2d3748', fontStyle: 'italic' }}>
          💡 Ce projet démontre comment construire une application React complète avec 
          une architecture scalable et maintenable.
        </p>
      </div>
    </div>
  );
};

export default About;
