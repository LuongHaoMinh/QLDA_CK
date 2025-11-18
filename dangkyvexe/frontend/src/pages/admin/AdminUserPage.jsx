// Vị trí: frontend/src/pages/admin/AdminUserPage.jsx
import React, { useState, useEffect } from 'react';
import { adminGetUsers, adminDeleteUser } from '../../services/apiService';

// Icon Thùng rác (Xóa)
const TrashIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12.154 0c-1.357 0-2.663.229-3.91.642M6.75 6H17.25m-10.5 0V4.5A2.25 2.25 0 0 1 8.25 2.25h7.5A2.25 2.25 0 0 1 18 4.5V6m-10.5 0h10.5" />
    </svg>
);

const AdminUserPage = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // 1. Tải danh sách người dùng
    const fetchUsers = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await adminGetUsers();
            setUsers(data);
        } catch (err) {
            setError(err.message);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    // 2. Xử lý Xóa Người dùng
    const handleDeleteUser = async (userId, userRole) => {
        if (userRole === 'admin') {
            alert('Không thể xóa tài khoản Admin.');
            return;
        }
        if (!window.confirm("Bạn có chắc muốn xóa người dùng này?")) {
            return;
        }
        try {
            await adminDeleteUser(userId);
            fetchUsers(); // Tải lại danh sách
        } catch (err) {
            setError(err.message);
        }
    };


    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-6">
                Quản lý Người dùng
            </h1>

            {error && <p className="text-red-500 mb-4">{error}</p>}

            {/* Bảng danh sách */}
            {loading && <p>Đang tải danh sách người dùng...</p>}
            {!loading && !error && (
                <div className="overflow-x-auto shadow-md rounded-lg">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Họ tên</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">SĐT</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Vai trò</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Hành động</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {users.map((user) => (
                                <tr key={user._id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.fullName}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{user.email}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{user.phone || 'N/A'}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                                            user.role === 'admin' 
                                            ? 'bg-red-100 text-red-800' 
                                            : 'bg-green-100 text-green-800'
                                        }`}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <button
                                            onClick={() => handleDeleteUser(user._id, user.role)}
                                            className="text-red-600 hover:text-red-800 disabled:text-gray-400"
                                            title="Xóa người dùng"
                                            disabled={user.role === 'admin'} // Không cho xóa Admin
                                        >
                                            <TrashIcon />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default AdminUserPage;