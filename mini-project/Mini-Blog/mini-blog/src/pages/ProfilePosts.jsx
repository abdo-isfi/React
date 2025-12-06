const ProfilePosts = () => {
  const samplePosts = [
    { id: 1, title: 'Mon premier article', date: '15 Nov 2025', status: 'Publié' },
    { id: 2, title: 'Guide React Router', date: '20 Nov 2025', status: 'Publié' },
    { id: 3, title: 'Redux en pratique', date: '25 Nov 2025', status: 'Brouillon' },
  ];

  return (
    <div style={{
      maxWidth: '800px',
      margin: '0 auto',
      padding: '2rem',
      backgroundColor: 'white',
      borderRadius: '12px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '2rem'
      }}>
        <h1 style={{ color: '#667eea', margin: 0 }}>Mes Articles</h1>
        <button style={{
          padding: '0.75rem 1.5rem',
          backgroundColor: '#667eea',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          fontWeight: '600',
          cursor: 'pointer',
          transition: 'all 0.3s ease'
        }}>
          + Nouvel Article
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {samplePosts.map((post) => (
          <div 
            key={post.id}
            style={{
              padding: '1.5rem',
              backgroundColor: '#f7fafc',
              borderRadius: '8px',
              border: '1px solid #e2e8f0',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              transition: 'all 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = 'none';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <div style={{ flex: 1 }}>
              <h3 style={{ 
                color: '#1a202c', 
                marginBottom: '0.5rem',
                fontSize: '1.125rem'
              }}>
                {post.title}
              </h3>
              <p style={{ 
                color: '#718096', 
                margin: 0,
                fontSize: '0.875rem'
              }}>
                📅 {post.date}
              </p>
            </div>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <span style={{
                padding: '0.25rem 0.75rem',
                backgroundColor: post.status === 'Publié' ? '#48bb78' : '#ed8936',
                color: 'white',
                borderRadius: '6px',
                fontSize: '0.75rem',
                fontWeight: '600'
              }}>
                {post.status}
              </span>
              <button style={{
                padding: '0.5rem 1rem',
                backgroundColor: 'transparent',
                color: '#667eea',
                border: '1px solid #667eea',
                borderRadius: '6px',
                fontSize: '0.875rem',
                fontWeight: '600',
                cursor: 'pointer'
              }}>
                Modifier
              </button>
            </div>
          </div>
        ))}
      </div>

      <div style={{
        marginTop: '2rem',
        padding: '1.5rem',
        backgroundColor: '#edf2f7',
        borderRadius: '8px',
        textAlign: 'center'
      }}>
        <p style={{ margin: 0, color: '#4a5568' }}>
          📊 Total: <strong>{samplePosts.length} articles</strong> | 
          Publiés: <strong>{samplePosts.filter(p => p.status === 'Publié').length}</strong> | 
          Brouillons: <strong>{samplePosts.filter(p => p.status === 'Brouillon').length}</strong>
        </p>
      </div>
    </div>
  );
};

export default ProfilePosts;
