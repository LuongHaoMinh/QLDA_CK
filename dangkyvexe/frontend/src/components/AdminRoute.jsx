// Vị trí: frontend/src/components/AdminRoute.jsx
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate, useLocation } from 'react-router-dom';

// Component này "bảo vệ" tất cả các trang Admin
const AdminRoute = ({ children }) => {
    const { isAuthenticated, isAdmin, loading } = useAuth();
    const location = useLocation();

    // 1. Chờ AuthContext kiểm tra (tránh F5 bị văng ra)
    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen">
                <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-orange-500"></div>
            </div>
        );
    }

    // 2. Đã kiểm tra xong
    if (isAuthenticated && isAdmin) {
        // Nếu đã đăng nhập VÀ là admin -> OK
        return children;
    }

    if (isAuthenticated && !isAdmin) {
        // Đã đăng nhập nhưng KHÔNG PHẢI admin -> Đuổi về trang chủ
        return <Navigate to="/" state={{ from: location }} replace />;
    }

    // 3. Chưa đăng nhập -> Đuổi về trang login
    return <Navigate to="/login" state={{ from: location }} replace />;
};

export default AdminRoute;