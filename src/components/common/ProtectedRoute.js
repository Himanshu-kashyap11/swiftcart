import { Navigate, useLocation } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';

const ProtectedRoute = ({ allowedRoles, children }) => {
  const location = useLocation();
  const { currentUser, isBootstrapping } = useStore();

  if (isBootstrapping) {
    return null;
  }

  if (!currentUser) {
    return (
      <Navigate
        to="/login"
        replace
        state={{
          from: location.pathname,
          message: 'Please sign in to access this page.',
        }}
      />
    );
  }

  if (allowedRoles && !allowedRoles.includes(currentUser.role)) {
    return (
      <Navigate
        to={currentUser.role === 'admin' ? '/admin' : '/user/dashboard'}
        replace
      />
    );
  }

  return children;
};

export default ProtectedRoute;
