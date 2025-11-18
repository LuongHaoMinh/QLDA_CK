// Vị trí: frontend/src/components/PrivateRoute.jsx
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate, useLocation } from 'react-router-dom';

// Component này "bảo vệ" các trang User (vd: /profile)
const PrivateRoute = ({ children }) => {
    const { isAuthenticated, loading } = useAuth();
    const location = useLocation();

    // 1. Chờ AuthContext kiểm tra
    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen">
                <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-orange-500"></div>
            </div>
        );
    }

    // 2. Đã kiểm tra xong
    // Nếu đã đăng nhập -> OK
    // Nếu chưa -> Đuổi về trang login
    return isAuthenticated ? children : <Navigate to="/login" state={{ from: location }} replace />;
};

export default PrivateRoute;