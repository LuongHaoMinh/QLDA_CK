// Vị trí: frontend/src/pages/admin/AdminDashboardPage.jsx
import React from 'react';
import { useAuth } from '../../context/AuthContext';

const AdminDashboardPage = () => {
    // Lấy thông tin user từ Context
    const { user } = useAuth(); 

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {/* Thêm ? để tránh lỗi khi user đang tải */}
                Chào mừng Admin, {user?.fullName}! 
            </h1>
            <p className="text-lg text-gray-700">
                Đây là Trang quản trị (Dashboard). Bạn có thể sử dụng menu bên trái để quản lý các chức năng.
            </p>
            <div className="mt-8 p-4 bg-blue-50 border border-blue-300 rounded-lg">
                <h3 className="font-bold text-blue-800">Lưu ý quan trọng:</h3>
                <p className="text-blue-700">
                    Để tạo một **Chuyến xe** (Trip), bạn cần phải tạo **Tuyến xe** (Route) và **Xe** (Bus) trước.
                </p>
            </div>
        </div>
    );
};

export default AdminDashboardPage;