import { useLocation, Navigate } from 'react-router-dom';

const PrivateRoute = ({ isAuthenticated, children }) => {
  const location = useLocation();

  if (isAuthenticated === 'unauthorized') {
    return <Navigate to="/login" state={{ from: location.pathname + location.search }} replace />;
  }

  return children;
};

export default PrivateRoute;
