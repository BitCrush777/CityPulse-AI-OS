import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import type { UserRole } from '../../context/AuthContext';
import { useAuth } from '../../context/AuthContext';
import { Skeleton } from '../ui/index';

interface ProtectedRouteProps {
  allowedRoles?: UserRole[];
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ allowedRoles }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="space-y-4 p-8 max-w-4xl mx-auto">
        <Skeleton className="h-12 w-1/3" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role as UserRole)) {
    // Redirect to their default allowed dashboard based on role
    if (user.role === 'Citizen') {
      return <Navigate to="/dashboard/citizen" replace />;
    }
    return <Navigate to="/dashboard/government" replace />;
  }

  return <Outlet />;
};

export const PublicOnlyRoute: React.FC = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="space-y-4 p-8 max-w-4xl mx-auto">
        <Skeleton className="h-12 w-1/3 text-center" />
      </div>
    );
  }

  if (user) {
    if (user.role === 'Citizen') {
      return <Navigate to="/dashboard/citizen" replace />;
    }
    return <Navigate to="/dashboard/government" replace />;
  }

  return <Outlet />;
};
