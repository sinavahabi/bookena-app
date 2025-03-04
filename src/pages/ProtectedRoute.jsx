import { Navigate, useLocation } from 'react-router-dom';

function ProtectedRoute({ isAuthenticated, children }) {
  const location = useLocation();

  if (isAuthenticated === 'authorized') {
    return <Navigate to={location.state ? location.state.from : '/'} replace />;
  }
  return children;
}

export default ProtectedRoute;
