// Vị trí: frontend/src/pages/admin/AdminStatsPage.jsx
import React from 'react';

const AdminStatsPage = () => {
    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-6">
                Thống kê
            </h1>
            <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-6 text-center">
                <h2 className="text-xl font-bold text-yellow-800">Chức năng đang phát triển</h2>
                <p className="text-yellow-700 mt-2">
                    Giao diện thống kê (biểu đồ doanh thu, số vé bán ra) sẽ được phát triển ở giai đoạn sau.
                </p>
            </div>
        </div>
    );
};

export default AdminStatsPage;