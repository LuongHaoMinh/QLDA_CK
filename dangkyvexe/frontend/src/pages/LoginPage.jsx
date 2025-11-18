// Vị trí: frontend/src/pages/LoginPage.jsx
import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { loginUser } from '../services/apiService';
import { useNavigate, Link } from 'react-router-dom';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    
    const { login } = useAuth(); // Lấy hàm login từ Context
    const navigate = useNavigate(); // Lấy hàm điều hướng

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            // 1. Gọi API service
            const data = await loginUser(email, password);
            // 2. Cập nhật AuthContext
            login(data);
            // 3. Điều hướng về trang chủ
            navigate('/');
        } catch (err) {
            setError(err.message);
        }
        setLoading(false);
    };

    return (
        <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-center text-orange-600 mb-6">
                Đăng nhập
            </h2>
            {error && <p className="text-red-500 text-center mb-4">{error}</p>}
            <form onSubmit={handleSubmit} className="space-y-4">
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                    required
                />
                <input
                    type="password"
                    placeholder="Mật khẩu"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg"
                    required
                />
                <button type="submit" disabled={loading} className="w-full bg-orange-600 text-white p-3 rounded-lg font-bold hover:bg-orange-700 disabled:bg-gray-400">
                    {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
                </button>
            </form>
            <div className="mt-6 text-center">
                <p className="text-sm text-gray-600">
                    Chưa có tài khoản?{' '}
                    <Link to="/register" className="text-orange-600 hover:underline">
                        Đăng ký ngay
                    </Link>
                </p>
                {/* <p className="text-sm text-gray-600 mt-2">
                    <Link to="/forgot-password" className="text-orange-600 hover:underline">
                        Quên mật khẩu?
                    </Link>
                </p> */}
            </div>
        </div>
    );
};

export default LoginPage;