import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import useAuthStore from '../store/authStore';
import { hasAccess } from '../utils/roleUtils';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, role } = useAuthStore();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!hasAccess(role, location.pathname)) {
    return <Navigate to="/dashboard" replace />; // Or a dedicated "unauthorized" page
  }

  return children;
};

export default ProtectedRoute;