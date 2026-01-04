import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth'; // PŘIDÁNO

const PrivateRoute = () => {
  const { isAuthenticated } = useAuth(); // POUŽITÍ useAuth hooku

  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default PrivateRoute;