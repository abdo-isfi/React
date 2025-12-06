import { useSelector } from 'react-redux';

const Editor = () => {
  const { email, userRole } = useSelector((state) => state.auth);
  
  return (
    <div>
      <h1>Editor</h1>
      <p>Cette zone est protégée par rôle (editor).</p>
      {email && (
        <div>
          <p>Connecté en tant que: <strong>{email}</strong></p>
          <p>Rôle: <strong>{userRole}</strong></p>
        </div>
      )}
      <p style={{ marginTop: '2rem', color: '#666' }}>
        Note: Pour accéder à cette page, vous devez vous connecter avec le rôle "editor".
      </p>
    </div>
  );
};

export default Editor;

