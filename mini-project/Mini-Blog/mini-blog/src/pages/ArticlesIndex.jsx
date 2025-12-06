const ArticlesIndex = () => {
  return (
    <div style={{
      padding: '3rem',
      textAlign: 'center',
      backgroundColor: '#f7fafc',
      borderRadius: '8px',
      border: '2px dashed #cbd5e0'
    }}>
      <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📚</div>
      <h2 style={{ color: '#667eea', marginBottom: '1rem' }}>Sélectionnez un article</h2>
      <p style={{ color: '#718096', fontSize: '1.125rem' }}>
        Choisissez un article dans la liste de gauche pour voir son contenu complet
      </p>
    </div>
  );
};

export default ArticlesIndex;
