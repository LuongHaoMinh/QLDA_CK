// Vị trí: frontend/src/components/Header.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext'; // Đảm bảo file này ở: src/context/AuthContext.jsx

// --- (Thêm các Icon SVG vào đây) ---
const HomeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-1">
        <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.422-.422 1.1-.422 1.522 0L21.75 12M4.5 9.75v10.5a1.5 1.5 0 0 0 1.5 1.5h12a1.5 1.5 0 0 0 1.5-1.5V9.75M10 20.25v-4.5a2.25 2.25 0 0 1 2.25-2.25h1.5a2.25 2.25 0 0 1 2.25 2.25v4.5" />
    </svg>
);
const ProfileIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-1">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
    </svg>
);
const AdminIcon = () => (
     <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-1">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75" />
    </svg>
);
// --- (Kết thúc Icon) ---


const Header = () => {
    // Dùng 'isAuthenticated' và 'isAdmin' để quyết định hiển thị link
    const { isAuthenticated, user, isAdmin, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout(); // Xóa token/user khỏi Context/localStorage
        // (apiService cũng sẽ gọi API /logout)
        navigate('/login');
    };

    return (
        <header className="bg-white shadow-md sticky top-0 z-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    
                    {/* Logo và Link Trang chủ */}
                    <div className="flex items-center space-x-6">
                        <Link to="/" className="flex items-center space-x-2">
                             <img 
                                className="h-10 w-auto" 
                                src="https://storage.googleapis.com/futa-busline-cms-dev/futa_logo_1636c8d030/futa_logo_1636c8d030.svg" 
                                alt="FUTA Bus Lines Logo"
                                // Fallback nếu logo lỗi
                                onError={(e) => e.target.src = 'https://placehold.co/150x40/f06624/white?text=FUTA'}
                            />
                            <span className="text-xl font-bold text-orange-600 hidden sm:block">
                                FUTA Bus
                            </span>
                        </Link>
                        <nav className="hidden sm:flex space-x-4">
                            <Link to="/" className="flex items-center text-gray-700 hover:text-orange-600 font-medium">
                                <HomeIcon /> Trang chủ
                            </Link>
                            {isAuthenticated && (
                                <Link to="/profile" className="flex items-center text-gray-700 hover:text-orange-600 font-medium">
                                    <ProfileIcon /> Hồ sơ
                                </Link>
                            )}
                        </nav>
                    </div>

                    {/* Link Admin và Xác thực */}
                    <div className="flex items-center space-x-4">
                        {/* Link Admin (chỉ hiển thị nếu là Admin) */}
                        {isAdmin && (
                            <Link to="/admin" className="flex items-center text-red-600 hover:text-red-700 font-bold p-2 bg-red-100 rounded-lg">
                                <AdminIcon /> Trang Admin
                            </Link>
                        )}
                        
                        {/* Nút Đăng nhập/Đăng xuất */}
                        {isAuthenticated ? (
                            <>
                                <span className="hidden lg:inline text-gray-700 font-semibold">
                                    {/* Thêm ? để tránh lỗi khi user đang tải */}
                                    Chào, {user?.fullName}! 
                                </span>
                                <button
                                    onClick={handleLogout}
                                    className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-300 transition"
                                >
                                    Đăng xuất
                                </button>
                            </>
                        ) : (
                            <>
                                <Link 
                                    to="/login" 
                                    className="text-gray-700 hover:text-orange-600 font-medium transition"
                                >
                                    Đăng nhập
                                </Link>
                                <Link 
                                    to="/register" 
                                    className="bg-orange-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-orange-700 transition shadow-md"
                                >
                                    Đăng ký
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;