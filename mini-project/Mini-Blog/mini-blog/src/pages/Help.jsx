const Help = () => {
  return (
    <div style={{
      maxWidth: '900px',
      margin: '0 auto',
      padding: '2rem',
      backgroundColor: 'white',
      borderRadius: '12px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    }}>
      <h1 style={{ color: '#667eea', marginBottom: '0.5rem' }}>Centre d'Aide - FAQ</h1>
      <p style={{ color: '#718096', marginBottom: '2rem' }}>
        Trouvez rapidement des réponses à vos questions
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {/* Question 1 */}
        <div style={{
          padding: '1.5rem',
          backgroundColor: '#f7fafc',
          borderRadius: '8px',
          border: '1px solid #e2e8f0'
        }}>
          <h3 style={{ color: '#667eea', marginBottom: '0.75rem', fontSize: '1.2rem' }}>
            📚 Comment naviguer dans le blog ?
          </h3>
          <p style={{ color: '#4a5568', lineHeight: '1.6', margin: 0 }}>
            Utilisez la barre de navigation en haut de la page. Si vous n'êtes pas connecté, 
            vous verrez les liens About, Contact, Help et Login. Une fois connecté, vous aurez 
            accès à Home, Articles, Profile et Admin.
          </p>
        </div>

        {/* Question 2 */}
        <div style={{
          padding: '1.5rem',
          backgroundColor: '#f7fafc',
          borderRadius: '8px',
          border: '1px solid #e2e8f0'
        }}>
          <h3 style={{ color: '#764ba2', marginBottom: '0.75rem', fontSize: '1.2rem' }}>
            🔐 Comment me connecter ?
          </h3>
          <p style={{ color: '#4a5568', lineHeight: '1.6', margin: 0 }}>
            Cliquez sur le bouton "Login" dans la barre de navigation. Entrez votre adresse 
            email et cliquez sur "Se connecter". Vous serez automatiquement redirigé vers 
            le tableau de bord admin.
          </p>
        </div>

        {/* Question 3 */}
        <div style={{
          padding: '1.5rem',
          backgroundColor: '#f7fafc',
          borderRadius: '8px',
          border: '1px solid #e2e8f0'
        }}>
          <h3 style={{ color: '#667eea', marginBottom: '0.75rem', fontSize: '1.2rem' }}>
            📝 Comment lire les articles ?
          </h3>
          <p style={{ color: '#4a5568', lineHeight: '1.6', margin: 0 }}>
            Accédez à la section Articles depuis la navigation. Vous verrez une liste 
            d'articles sur la gauche. Cliquez sur un article pour voir son contenu complet 
            sur la droite. Utilisez le bouton "Lire plus" si le contenu est tronqué.
          </p>
        </div>

        {/* Question 4 */}
        <div style={{
          padding: '1.5rem',
          backgroundColor: '#f7fafc',
          borderRadius: '8px',
          border: '1px solid #e2e8f0'
        }}>
          <h3 style={{ color: '#764ba2', marginBottom: '0.75rem', fontSize: '1.2rem' }}>
            💬 Comment voir les commentaires ?
          </h3>
          <p style={{ color: '#4a5568', lineHeight: '1.6', margin: 0 }}>
            Sur la page de détail d'un article, cliquez sur le bouton "Voir les commentaires". 
            Vous serez redirigé vers une page dédiée affichant tous les commentaires de cet article.
          </p>
        </div>

        {/* Question 5 */}
        <div style={{
          padding: '1.5rem',
          backgroundColor: '#f7fafc',
          borderRadius: '8px',
          border: '1px solid #e2e8f0'
        }}>
          <h3 style={{ color: '#667eea', marginBottom: '0.75rem', fontSize: '1.2rem' }}>
            🚪 Comment me déconnecter ?
          </h3>
          <p style={{ color: '#4a5568', lineHeight: '1.6', margin: 0 }}>
            Allez sur la page Admin et cliquez sur le bouton "Se déconnecter". Vous serez 
            automatiquement redirigé vers la page d'accueil et la navigation reviendra à 
            son état non-authentifié.
          </p>
        </div>

        {/* Question 6 */}
        <div style={{
          padding: '1.5rem',
          backgroundColor: '#f7fafc',
          borderRadius: '8px',
          border: '1px solid #e2e8f0'
        }}>
          <h3 style={{ color: '#764ba2', marginBottom: '0.75rem', fontSize: '1.2rem' }}>
            ⚙️ Quelles sont les technologies utilisées ?
          </h3>
          <p style={{ color: '#4a5568', lineHeight: '1.6', margin: 0 }}>
            Ce blog est construit avec React 19, React Router DOM pour la navigation, 
            Redux Toolkit pour la gestion d'état, et Vite comme outil de build. Le design 
            utilise des gradients modernes et la police Inter pour une apparence professionnelle.
          </p>
        </div>
      </div>

      <div style={{
        marginTop: '2rem',
        padding: '1.5rem',
        backgroundColor: '#edf2f7',
        borderRadius: '8px',
        textAlign: 'center'
      }}>
        <p style={{ margin: 0, color: '#2d3748' }}>
          🤔 Vous avez d'autres questions ? Contactez-nous via la page <strong>Contact</strong>
        </p>
      </div>
    </div>
  );
};

export default Help;
