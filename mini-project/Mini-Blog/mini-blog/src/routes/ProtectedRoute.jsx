import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

const ProtectedRoute = ({ children, requireRole = null }) => {
  const { isAuth, userRole } = useSelector((state) => state.auth);
  const location = useLocation();
  
  if (!isAuth) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }
  
  if (requireRole && userRole !== requireRole) {
    return <Navigate to="/" replace />;
  }
  
  return children;
};

export default ProtectedRoute;

