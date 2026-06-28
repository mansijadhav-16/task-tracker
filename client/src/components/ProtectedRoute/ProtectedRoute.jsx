import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Loader from '../Loader/Loader';

/**
 * Route guard that redirects unauthenticated users to the login screen
 */
const ProtectedRoute = ({ children }) => {
  const { user, authLoading } = useAuth();

  // Show a full loader during initial session check to prevent screen flickers
  if (authLoading) {
    return <Loader message="Verifying session..." />;
  }

  // If user is not logged in, redirect them to Login page
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
