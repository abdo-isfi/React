import { Outlet, NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Layout = () => {
  const { isAuth } = useSelector((state) => state.auth);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <nav style={{
        padding: '1rem 2rem',
        background: 'white',
        boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
        borderBottom: '1px solid #e2e8f0',
        position: 'sticky',
        top: 0,
        zIndex: 1000
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <h1 style={{
            margin: 0,
            color: '#1a202c',
            fontSize: '1.5rem',
            fontWeight: '700',
            letterSpacing: '-0.5px'
          }}>
            Mini Blog
          </h1>
          
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            {!isAuth ? (
              // Links for non-authenticated users
              <>
                <NavLink 
                  to="/about" 
                  style={({ isActive }) => ({
                    color: isActive ? '#667eea' : '#4a5568',
                    textDecoration: 'none',
                    padding: '0.5rem 1rem',
                    borderRadius: '8px',
                    fontWeight: isActive ? '600' : '500',
                    backgroundColor: isActive ? '#f7fafc' : 'transparent',
                    transition: 'all 0.3s ease',
                    border: isActive ? '1px solid #e2e8f0' : '1px solid transparent'
                  })}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#f7fafc'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = e.target.classList.contains('active') ? '#f7fafc' : 'transparent'}
                >
                  About
                </NavLink>
                <NavLink 
                  to="/contact" 
                  style={({ isActive }) => ({
                    color: 'white',
                    textDecoration: 'none',
                    padding: '0.5rem 1rem',
                    borderRadius: '8px',
                    fontWeight: isActive ? '600' : '400',
                    backgroundColor: isActive ? 'rgba(255,255,255,0.2)' : 'transparent',
                    transition: 'all 0.3s ease',
                    border: isActive ? '1px solid rgba(255,255,255,0.3)' : '1px solid transparent'
                  })}
                  onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.15)'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = e.target.classList.contains('active') ? 'rgba(255,255,255,0.2)' : 'transparent'}
                >
                  Contact
                </NavLink>
                <NavLink 
                  to="/help" 
                  style={({ isActive }) => ({
                    color: 'white',
                    textDecoration: 'none',
                    padding: '0.5rem 1rem',
                    borderRadius: '8px',
                    fontWeight: isActive ? '600' : '400',
                    backgroundColor: isActive ? 'rgba(255,255,255,0.2)' : 'transparent',
                    transition: 'all 0.3s ease',
                    border: isActive ? '1px solid rgba(255,255,255,0.3)' : '1px solid transparent'
                  })}
                  onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.15)'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = e.target.classList.contains('active') ? 'rgba(255,255,255,0.2)' : 'transparent'}
                >
                  Help
                </NavLink>
                <NavLink 
                  to="/login" 
                  style={({ isActive }) => ({
                    color: 'white',
                    textDecoration: 'none',
                    padding: '0.5rem 1.5rem',
                    borderRadius: '8px',
                    fontWeight: '600',
                    backgroundColor: '#667eea',
                    transition: 'all 0.3s ease',
                    boxShadow: isActive ? '0 4px 12px rgba(102,126,234,0.3)' : '0 2px 8px rgba(102,126,234,0.2)'
                  })}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 6px 16px rgba(0,0,0,0.2)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
                  }}
                >
                  Login
                </NavLink>
              </>
            ) : (
              // Links for authenticated users
              <>
                <NavLink 
                  to="/" 
                  style={({ isActive }) => ({
                    color: isActive ? '#667eea' : '#4a5568',
                    textDecoration: 'none',
                    padding: '0.5rem 1rem',
                    borderRadius: '8px',
                    fontWeight: isActive ? '600' : '500',
                    backgroundColor: isActive ? '#f7fafc' : 'transparent',
                    transition: 'all 0.3s ease',
                    border: isActive ? '1px solid #e2e8f0' : '1px solid transparent'
                  })}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#f7fafc'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = e.target.classList.contains('active') ? '#f7fafc' : 'transparent'}
                >
                  Home
                </NavLink>
                <NavLink 
                  to="/articles" 
                  style={({ isActive }) => ({
                    color: isActive ? '#667eea' : '#4a5568',
                    textDecoration: 'none',
                    padding: '0.5rem 1rem',
                    borderRadius: '8px',
                    fontWeight: isActive ? '600' : '500',
                    backgroundColor: isActive ? '#f7fafc' : 'transparent',
                    transition: 'all 0.3s ease',
                    border: isActive ? '1px solid #e2e8f0' : '1px solid transparent'
                  })}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#f7fafc'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = e.target.classList.contains('active') ? '#f7fafc' : 'transparent'}
                >
                  Articles
                </NavLink>
                <NavLink 
                  to="/contact" 
                  style={({ isActive }) => ({
                    color: isActive ? '#667eea' : '#4a5568',
                    textDecoration: 'none',
                    padding: '0.5rem 1rem',
                    borderRadius: '8px',
                    fontWeight: isActive ? '600' : '500',
                    backgroundColor: isActive ? '#f7fafc' : 'transparent',
                    transition: 'all 0.3s ease',
                    border: isActive ? '1px solid #e2e8f0' : '1px solid transparent'
                  })}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#f7fafc'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = e.target.classList.contains('active') ? '#f7fafc' : 'transparent'}
                >
                  Contact
                </NavLink>
                <NavLink 
                  to="/profile" 
                  style={({ isActive }) => ({
                    color: isActive ? '#667eea' : '#4a5568',
                    textDecoration: 'none',
                    padding: '0.5rem 1rem',
                    borderRadius: '8px',
                    fontWeight: isActive ? '600' : '500',
                    backgroundColor: isActive ? '#f7fafc' : 'transparent',
                    transition: 'all 0.3s ease',
                    border: isActive ? '1px solid #e2e8f0' : '1px solid transparent'
                  })}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#f7fafc'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = e.target.classList.contains('active') ? '#f7fafc' : 'transparent'}
                >
                  Profile
                </NavLink>
                <NavLink 
                  to="/admin" 
                  style={({ isActive }) => ({
                    color: isActive ? '#667eea' : '#4a5568',
                    textDecoration: 'none',
                    padding: '0.5rem 1rem',
                    borderRadius: '8px',
                    fontWeight: isActive ? '600' : '500',
                    backgroundColor: isActive ? '#f7fafc' : 'transparent',
                    transition: 'all 0.3s ease',
                    border: isActive ? '1px solid #e2e8f0' : '1px solid transparent'
                  })}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#f7fafc'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = e.target.classList.contains('active') ? '#f7fafc' : 'transparent'}
                >
                  Admin
                </NavLink>
              </>
            )}
          </div>
        </div>
      </nav>
      
      <main style={{
        flex: 1,
        maxWidth: '1200px',
        width: '100%',
        margin: '0 auto',
        padding: '2rem',
        backgroundColor: '#f8f9fa'
      }}>
        <Outlet />
      </main>
      
      <footer style={{
        padding: '2rem',
        textAlign: 'center',
        background: 'white',
        borderTop: '1px solid #e2e8f0',
        color: '#4a5568',
        marginTop: 'auto'
      }}>
        <p style={{ margin: 0 }}>© 2025 Mini Blog - Built with React Router & Redux</p>
      </footer>
    </div>
  );
};

export default Layout;
