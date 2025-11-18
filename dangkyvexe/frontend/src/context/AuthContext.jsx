// Vị trí: frontend/src/context/AuthContext.jsx
// BẠN ĐANG BỊ THIẾU FILE NÀY
import React, { createContext, useContext, useState, useEffect } from 'react';

// 1. Tạo Context
const AuthContext = createContext(null);

// 2. Tạo Hook (để dễ dàng sử dụng)
export const useAuth = () => {
    return useContext(AuthContext);
};

// 3. Tạo Provider (Component "bộ não")
export const AuthProvider = ({ children }) => {
    const [auth, setAuth] = useState(null); // Sẽ chứa { token, user }
    const [loading, setLoading] = useState(true); // Trạng thái chờ

    // 4. Kiểm tra localStorage khi component được tải
    useEffect(() => {
        try {
            const storedAuth = localStorage.getItem('auth');
            if (storedAuth) {
                const parsedAuth = JSON.parse(storedAuth);
                setAuth(parsedAuth);
            }
        } catch (error) {
            console.error("Lỗi đọc localStorage:", error);
            localStorage.removeItem('auth'); // Xóa nếu bị lỗi
        }
        setLoading(false); // Hoàn tất kiểm tra
    }, []);

    // 5. Hàm Login
    const login = (authData) => {
        try {
            localStorage.setItem('auth', JSON.stringify(authData));
            setAuth(authData);
        } catch (error) {
            console.error("Lỗi lưu vào localStorage:", error);
        }
    };

    // 6. Hàm Logout
    const logout = () => {
        localStorage.removeItem('auth');
        setAuth(null);
    };
    
    // 7. Hàm cập nhật User (ví dụ: khi đổi tên, sđt)
    const updateUser = (updatedUser) => {
        if (!auth) return;
        
        const newAuthData = {
            ...auth,
            user: {
                ...auth.user,
                ...updatedUser // Ghi đè thông tin mới
            }
        };
        
        try {
            localStorage.setItem('auth', JSON.stringify(newAuthData));
            setAuth(newAuthData);
        } catch (error) {
            console.error("Lỗi cập nhật localStorage:", error);
        }
    };

    // 8. Các giá trị được cung cấp cho toàn bộ App
    const value = {
        isAuthenticated: !!auth, // (true/false)
        user: auth?.user,        // (null hoặc { _id, email, ... })
        token: auth?.token,      // (null hoặc <string>)
        isAdmin: auth?.user?.role === 'admin',
        loading, // (true/false) - Trạng thái chờ của AuthContext
        login,
        logout,
        updateUser,
    };

    // Chỉ render children khi đã kiểm tra xong (loading = false)
    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};