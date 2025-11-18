// Vị trí: frontend/src/components/AdminLayout.jsx
import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';

// Dùng NavLink thay vì Link để tự động có class 'active'
const AdminNavLink = ({ to, children }) => {
    return (
        <NavLink
            to={to}
            // 'end' đảm bảo link "Dashboard" (to="/admin")
            // không bị active khi ở /admin/routes
            end 
            className={({ isActive }) =>
                `flex items-center px-4 py-3 rounded-lg transition duration-200 ${
                    isActive
                        ? 'bg-orange-600 text-white shadow-lg'
                        : 'text-gray-700 hover:bg-orange-100 hover:text-orange-600'
                }`
            }
        >
            {children}
        </NavLink>
    );
};

const AdminLayout = () => {
    return (
        <div className="flex flex-col md:flex-row min-h-[calc(100vh-200px)] gap-6">
            {/* 1. Sidebar (Thanh menu bên trái) */}
            <aside className="w-full md:w-64 bg-white shadow-xl rounded-lg p-4 flex-shrink-0 h-full">
                <h2 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">
                    Admin Menu
                </h2>
                <nav className="space-y-2">
                    <AdminNavLink to="/admin">
                        Dashboard
                    </AdminNavLink>
                    <AdminNavLink to="/admin/routes">
                        Quản lý Tuyến xe
                    </AdminNavLink>
                    <AdminNavLink to="/admin/buses">
                        Quản lý Xe
                    </AdminNavLink>
                    <AdminNavLink to="/admin/trips">
                        Quản lý Chuyến xe
                    </AdminNavLink>
                    <AdminNavLink to="/admin/users">
                        Quản lý Người dùng
                    </AdminNavLink>
                    <AdminNavLink to="/admin/stats">
                        Thống kê
                    </AdminNavLink>
                </nav>
            </aside>

            {/* 2. Main Content (Nội dung chính bên phải) */}
            <div className="flex-grow bg-white rounded-lg shadow-xl p-6">
                {/* <Outlet> là component của React Router
                  Nó sẽ render trang con tương ứng với URL 
                  (ví dụ: AdminRoutePage khi ở /admin/routes)
                */}
                <Outlet />
            </div>
        </div>
    );
};

export default AdminLayout;