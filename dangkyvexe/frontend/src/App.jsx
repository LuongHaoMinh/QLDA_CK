// Vị trí: frontend/src/App.jsx
// ĐÂY LÀ BẢN CẬP NHẬT LỚN (Kết nối Layout và Admin)

import React from 'react';
// Sửa: Thêm useLocation, Navigate
import { Routes, Route, useLocation, Navigate } from 'react-router-dom'; 
import { useAuth } from './context/AuthContext';

// Import Layout (Bạn vừa tạo)
import Header from './components/Header'; // Thanh điều hướng
import Footer from './components/Footer'; // Chân trang
import AdminLayout from './components/AdminLayout'; // Layout cho trang Admin

// Import "Bảo vệ" (Bạn đã tạo ở Giai đoạn 4)
import PrivateRoute from './components/PrivateRoute';
import AdminRoute from './components/AdminRoute';

// Import các trang Khách hàng (Pages) (Đã có)
import HomePage from './pages/HomePage';
import SearchResultsPage from './pages/SearchResultsPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';

// Import các trang Admin (Chúng ta sẽ tạo file Dashboard ngay sau đây)
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
// import AdminRoutePage from './pages/admin/AdminRoutePage';
// import AdminBusPage from './pages/admin/AdminBusPage';
// import AdminTripPage from './pages/admin/AdminTripPage';
// import AdminUserPage from './pages/admin/AdminUserPage';
// import AdminStatsPage from './pages/admin/AdminStatsPage';

// CSS
import './App.css';
import './index.css';


function App() {
    return (
        <div className="flex flex-col min-h-screen bg-gray-100 font-sans">
            {/* Header / Navbar (Luôn hiển thị) */}
            <Header />

            {/* Main Content */}
            <main className="flex-grow container mx-auto p-4 md:p-8">
                
                {/* Hệ thống Định tuyến (Routing) */}
                <Routes>
                    
                    {/* === Public Routes (Khách) === */}
                    <Route path="/" element={<HomePage />} />
                    <Route path="/search" element={<SearchResultsPage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />

                    {/* === Private Routes (User đã đăng nhập) === */}
                    <Route 
                        path="/profile" 
                        element={
                            <PrivateRoute>
                                <ProfilePage />
                            </PrivateRoute>
                        } 
                    />
                    
                    {/* === Admin Routes (Chỉ Admin) === */}
                    <Route 
                        path="/admin" 
                        element={
                            <AdminRoute>
                                <AdminLayout />
                            </AdminRoute>
                        } 
                    >
                        {/* Trang con mặc định (index) (ví dụ /admin) */}
                        <Route index element={<AdminDashboardPage />} />
                        
                        {/* (Chúng ta sẽ thêm các trang con ở Phần 2) */}
                        {/* <Route path="routes" element={<AdminRoutePage />} /> */}
                        {/* <Route path="buses" element={<AdminBusPage />} /> */}
                        {/* <Route path="trips" element={<AdminTripPage />} /> */}
                        {/* <Route path="users" element={<AdminUserPage />} /> */}
                        {/* <Route path="stats" element={<AdminStatsPage />} /> */}
                    </Route>

                </Routes>
            </main>

            {/* Footer (Luôn hiển thị) */}
            <Footer />
        </div>
    );
}

export default App;