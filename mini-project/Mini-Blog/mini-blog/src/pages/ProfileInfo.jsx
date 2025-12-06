import { useSelector } from 'react-redux';

const ProfileInfo = () => {
  const { email, userRole } = useSelector((state) => state.auth);

  return (
    <div style={{
      maxWidth: '600px',
      margin: '0 auto',
      padding: '2rem',
      backgroundColor: 'white',
      borderRadius: '12px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    }}>
      <h1 style={{ color: '#667eea', marginBottom: '2rem' }}>Informations du Profil</h1>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div style={{
          padding: '1.5rem',
          backgroundColor: '#f7fafc',
          borderRadius: '8px',
          border: '1px solid #e2e8f0'
        }}>
          <label style={{ 
            display: 'block', 
            color: '#718096', 
            fontSize: '0.875rem',
            marginBottom: '0.5rem',
            fontWeight: '600'
          }}>
            Email
          </label>
          <p style={{ 
            margin: 0, 
            color: '#1a202c', 
            fontSize: '1.125rem',
            fontWeight: '500'
          }}>
            {email || 'Non connecté'}
          </p>
        </div>

        <div style={{
          padding: '1.5rem',
          backgroundColor: '#f7fafc',
          borderRadius: '8px',
          border: '1px solid #e2e8f0'
        }}>
          <label style={{ 
            display: 'block', 
            color: '#718096', 
            fontSize: '0.875rem',
            marginBottom: '0.5rem',
            fontWeight: '600'
          }}>
            Rôle
          </label>
          <p style={{ 
            margin: 0, 
            color: '#1a202c', 
            fontSize: '1.125rem',
            fontWeight: '500'
          }}>
            <span style={{
              display: 'inline-block',
              padding: '0.25rem 0.75rem',
              backgroundColor: userRole === 'admin' ? '#667eea' : '#764ba2',
              color: 'white',
              borderRadius: '6px',
              fontSize: '0.875rem',
              textTransform: 'capitalize'
            }}>
              {userRole || 'Guest'}
            </span>
          </p>
        </div>

        <div style={{
          padding: '1.5rem',
          backgroundColor: '#f7fafc',
          borderRadius: '8px',
          border: '1px solid #e2e8f0'
        }}>
          <label style={{ 
            display: 'block', 
            color: '#718096', 
            fontSize: '0.875rem',
            marginBottom: '0.5rem',
            fontWeight: '600'
          }}>
            Statut du Compte
          </label>
          <p style={{ 
            margin: 0, 
            color: '#1a202c', 
            fontSize: '1.125rem',
            fontWeight: '500'
          }}>
            <span style={{
              display: 'inline-block',
              padding: '0.25rem 0.75rem',
              backgroundColor: '#48bb78',
              color: 'white',
              borderRadius: '6px',
              fontSize: '0.875rem'
            }}>
              ✓ Actif
            </span>
          </p>
        </div>

        <div style={{
          padding: '1.5rem',
          backgroundColor: '#f7fafc',
          borderRadius: '8px',
          border: '1px solid #e2e8f0'
        }}>
          <label style={{ 
            display: 'block', 
            color: '#718096', 
            fontSize: '0.875rem',
            marginBottom: '0.5rem',
            fontWeight: '600'
          }}>
            Membre depuis
          </label>
          <p style={{ 
            margin: 0, 
            color: '#1a202c', 
            fontSize: '1.125rem',
            fontWeight: '500'
          }}>
            Novembre 2025
          </p>
        </div>
      </div>

      <div style={{
        marginTop: '2rem',
        padding: '1rem',
        backgroundColor: '#edf2f7',
        borderRadius: '8px',
        textAlign: 'center'
      }}>
        <p style={{ margin: 0, color: '#4a5568', fontSize: '0.875rem' }}>
          💡 Vous pouvez mettre à jour vos informations dans les paramètres
        </p>
      </div>
    </div>
  );
};

export default ProfileInfo;
