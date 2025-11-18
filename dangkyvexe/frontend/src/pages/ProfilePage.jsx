// Vị trí: frontend/src/pages/ProfilePage.jsx
// BẠN ĐANG BỊ THIẾU FILE NÀY
import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { updateUserProfile, changePassword } from '../services/apiService';

const ProfilePage = () => {
    const { user, updateUser } = useAuth(); // Lấy user và hàm updateUser từ Context

    // Tab đang active
    const [activeTab, setActiveTab] = useState('profile'); // 'profile' | 'password'

    // State cho Form Thông tin
    const [fullName, setFullName] = useState('');
    const [phone, setPhone] = useState('');
    const [loadingProfile, setLoadingProfile] = useState(false);
    const [errorProfile, setErrorProfile] = useState(null);
    const [successProfile, setSuccessProfile] = useState(null);

    // State cho Form Mật khẩu
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmNewPassword, setConfirmNewPassword] = useState('');
    const [loadingPassword, setLoadingPassword] = useState(false);
    const [errorPassword, setErrorPassword] = useState(null);
    const [successPassword, setSuccessPassword] = useState(null);

    // 1. Tải thông tin user từ context vào form
    useEffect(() => {
        if (user) {
            setFullName(user.fullName || '');
            setPhone(user.phone || '');
        }
    }, [user]);

    // 2. Xử lý Cập nhật Thông tin
    const handleProfileSubmit = async (e) => {
        e.preventDefault();
        setLoadingProfile(true);
        setErrorProfile(null);
        setSuccessProfile(null);

        try {
            const updatedData = { fullName, phone };
            const updatedUser = await updateUserProfile(updatedData);
            
            // Cập nhật user trong AuthContext
            updateUser(updatedUser); 
            
            setSuccessProfile('Cập nhật thông tin thành công!');

        } catch (err) {
            setErrorProfile(err.message || 'Lỗi khi cập nhật thông tin.');
        } finally {
            setLoadingProfile(false);
        }
    };

    // 3. Xử lý Đổi Mật khẩu
    const handlePasswordSubmit = async (e) => {
        e.preventDefault();
        
        if (newPassword !== confirmNewPassword) {
            setErrorPassword('Mật khẩu mới không khớp.');
            return;
        }
        
        setLoadingPassword(true);
        setErrorPassword(null);
        setSuccessPassword(null);

        try {
            const data = await changePassword(currentPassword, newPassword);
            setSuccessPassword(data.message || 'Đổi mật khẩu thành công!');
            // Reset form
            setCurrentPassword('');
            setNewPassword('');
            setConfirmNewPassword('');

        } catch (err) {
            setErrorPassword(err.message || 'Lỗi khi đổi mật khẩu.');
        } finally {
            setLoadingPassword(false);
        }
    };


    return (
        <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">
                Quản lý tài khoản
            </h1>

            {/* Tabs */}
            <div className="flex border-b border-gray-300 mb-6">
                <button
                    onClick={() => setActiveTab('profile')}
                    className={`py-3 px-6 font-semibold ${
                        activeTab === 'profile'
                            ? 'border-b-2 border-orange-600 text-orange-600'
                            : 'text-gray-600 hover:text-gray-800'
                    }`}
                >
                    Thông tin cá nhân
                </button>
                <button
                    onClick={() => setActiveTab('password')}
                    className={`py-3 px-6 font-semibold ${
                        activeTab === 'password'
                            ? 'border-b-2 border-orange-600 text-orange-600'
                            : 'text-gray-600 hover:text-gray-800'
                    }`}
                >
                    Đổi mật khẩu
                </button>
            </div>

            {/* Nội dung Tabs */}
            <div className="bg-white rounded-xl shadow-2xl p-8">

                {/* --- TAB THÔNG TIN CÁ NHÂN --- */}
                {activeTab === 'profile' && (
                    <form onSubmit={handleProfileSubmit} className="space-y-6">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">
                            Thông tin cá nhân
                        </h2>
                        
                        {/* Báo lỗi/Thành công */}
                        {errorProfile && <div className="p-3 bg-red-100 text-red-700 rounded-lg">{errorProfile}</div>}
                        {successProfile && <div className="p-3 bg-green-100 text-green-700 rounded-lg">{successProfile}</div>}

                        <div>
                            <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                                Email (Không thể thay đổi)
                            </label>
                            <input
                                type="email"
                                id="email"
                                value={user?.email || ''}
                                disabled
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-100 text-gray-500"
                            />
                        </div>

                        <div>
                            <label htmlFor="fullName" className="block text-sm font-semibold text-gray-700 mb-2">
                                Họ và tên
                            </label>
                            <input
                                type="text"
                                id="fullName"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                            />
                        </div>

                        <div>
                            <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                                Số điện thoại
                            </label>
                            <input
                                type="tel"
                                id="phone"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                            />
                        </div>

                        <div>
                            <button
                                type="submit"
                                disabled={loadingProfile}
                                className="w-full bg-orange-600 text-white text-lg font-bold py-3 rounded-lg hover:bg-orange-700 transition duration-300 disabled:opacity-50"
                            >
                                {loadingProfile ? 'Đang cập nhật...' : 'Cập nhật thông tin'}
                            </button>
                        </div>
                    </form>
                )}

                {/* --- TAB ĐỔI MẬT KHẨU --- */}
                {activeTab === 'password' && (
                    <form onSubmit={handlePasswordSubmit} className="space-y-6">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">
                            Đổi mật khẩu
                        </h2>
                        
                        {/* Báo lỗi/Thành công */}
                        {errorPassword && <div className="p-3 bg-red-100 text-red-700 rounded-lg">{errorPassword}</div>}
                        {successPassword && <div className="p-3 bg-green-100 text-green-700 rounded-lg">{successPassword}</div>}

                        <div>
                            <label htmlFor="currentPassword" className="block text-sm font-semibold text-gray-700 mb-2">
                                Mật khẩu cũ
                            </label>
                            <input
                                type="password"
                                id="currentPassword"
                                value={currentPassword}
                                onChange={(e) => setCurrentPassword(e.target.value)}
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                            />
                        </div>

                        <div>
                            <label htmlFor="newPassword" className="block text-sm font-semibold text-gray-700 mb-2">
                                Mật khẩu mới
                            </label>
                            <input
                                type="password"
                                id="newPassword"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                            />
                        </div>

                        <div>
                            <label htmlFor="confirmNewPassword" className="block text-sm font-semibold text-gray-700 mb-2">
                                Nhập lại mật khẩu mới
                            </label>
                            <input
                                type="password"
                                id="confirmNewPassword"
                                value={confirmNewPassword}
                                onChange={(e) => setConfirmNewPassword(e.target.value)}
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                            />
                        </div>

                        <div>
                            <button
                                type="submit"
                                disabled={loadingPassword}
                                className="w-full bg-blue-600 text-white text-lg font-bold py-3 rounded-lg hover:bg-blue-700 transition duration-300 disabled:opacity-50"
                            >
                                {loadingPassword ? 'Đang xử lý...' : 'Đổi mật khẩu'}
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
};

export default ProfilePage;