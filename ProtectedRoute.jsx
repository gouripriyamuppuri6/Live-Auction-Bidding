import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, allowedRoles }) => {
    const { isAuthenticated, user, loading } = useAuth();
    const location = useLocation();

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-darkBg text-slate-100">
                <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 border-4 border-primaryAccent border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-slate-400 font-medium">Verifying authorization...</p>
                </div>
            </div>
        );
    }

    if (!isAuthenticated) {
        // Redirect to login page and save location to return to it
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        // User role not authorized, redirect to home page
        return <Navigate to="/" replace />;
    }

    return children;
};

export default ProtectedRoute;
