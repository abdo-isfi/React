import { useState } from 'react';
import { useNavigate, useLocation, Navigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { login } from '../features/auth/authSlice';

const Login = () => {
  const [email, setEmail] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const isAuth = useSelector((state) => state.auth.isAuth);
  
  // Auto-redirect if already logged in
  if (isAuth) {
    return <Navigate to="/admin" replace />;
  }
  
  const from = location.state?.from;
  
  const handleSubmit = (e) => {
    e.preventDefault();
    // Dispatch login action with email and default role
    dispatch(login({ email, role: 'admin' }));
    
    // Redirect to the page they came from or to /admin
    navigate(from || '/admin');
  };
  
  return (
    <div>
      <h1>Connexion</h1>
      
      {from && (
        <p style={{ color: '#d9534f', marginBottom: '1rem' }}>
          Vous devez être connecté pour accéder à : <strong>{from}</strong>
        </p>
      )}
      
      <form onSubmit={handleSubmit} style={{ maxWidth: '400px' }}>
        <div style={{ marginBottom: '1rem' }}>
          <label htmlFor="email" style={{ display: 'block', marginBottom: '0.5rem' }}>
            Email:
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: '100%',
              padding: '0.5rem',
              fontSize: '14px',
              border: '1px solid #ccc',
              borderRadius: '5px'
            }}
            required
          />
        </div>
        
        <button 
          type="submit"
          style={{
            padding: '10px 20px',
            fontSize: '16px',
            backgroundColor: '#333',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Se connecter
        </button>
      </form>
    </div>
  );
};

export default Login;

