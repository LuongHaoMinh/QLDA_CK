// Vị trí: frontend/src/pages/admin/AdminRoutePage.jsx
import React, { useState, useEffect } from 'react';
import { adminGetRoutes, adminCreateRoute, adminDeleteRoute } from '../../services/apiService';
import Modal from '../../components/Modal'; // Import Modal

// Icon Thùng rác (Xóa)
const TrashIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12.154 0c-1.357 0-2.663.229-3.91.642M6.75 6H17.25m-10.5 0V4.5A2.25 2.25 0 0 1 8.25 2.25h7.5A2.25 2.25 0 0 1 18 4.5V6m-10.5 0h10.5" />
    </svg>
);

const AdminRoutePage = () => {
    const [routes, setRoutes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showModal, setShowModal] = useState(false);

    // State cho form
    const [origin, setOrigin] = useState('');
    const [destination, setDestination] = useState('');
    const [durationHours, setDurationHours] = useState('');
    const [distanceKm, setDistanceKm] = useState(''); // Thêm distance

    // 1. Tải danh sách các tuyến
    const fetchRoutes = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await adminGetRoutes();
            setRoutes(data);
        } catch (err) {
            setError(err.message);
        }
        setLoading(false);
    };

    // Tải lần đầu
    useEffect(() => {
        fetchRoutes();
    }, []);

    // 2. Xử lý Thêm Tuyến
    const handleAddRoute = async (e) => {
        e.preventDefault();
        setError(null);
        try {
            const newRoute = await adminCreateRoute({ 
                origin, 
                destination, 
                durationHours: Number(durationHours),
                distanceKm: Number(distanceKm) // Thêm distance
            });
            setRoutes([...routes, newRoute]); // Thêm vào danh sách
            // Reset form
            setOrigin('');
            setDestination('');
            setDurationHours('');
            setDistanceKm('');
            setShowModal(false); // Đóng modal
        } catch (err) {
            setError(err.message); // Hiển thị lỗi (vd: Tuyến đã tồn tại)
        }
    };

    // 3. Xử lý Xóa Tuyến
    const handleDeleteRoute = async (routeId) => {
        if (!window.confirm("Bạn có chắc muốn xóa tuyến xe này? (Nếu tuyến đã có chuyến xe, có thể gây lỗi)")) {
            return;
        }
        try {
            await adminDeleteRoute(routeId);
            fetchRoutes(); // Tải lại danh sách
        } catch (err) {
            setError(err.message);
        }
    };


    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-900">
                    Quản lý Tuyến xe
                </h1>
                <button
                    onClick={() => setShowModal(true)}
                    className="bg-orange-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-orange-700 transition"
                >
                    + Thêm Tuyến mới
                </button>
            </div>

            {/* Modal Thêm mới */}
            <Modal show={showModal} onClose={() => setShowModal(false)} title="Tạo Tuyến xe mới">
                <form onSubmit={handleAddRoute} className="space-y-4">
                    {error && <p className="text-red-500 text-center">{error}</p>}
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Điểm đi (Origin)</label>
                        <input
                            type="text"
                            placeholder="TP. Hồ Chí Minh"
                            value={origin}
                            onChange={(e) => setOrigin(e.target.value)}
                            required
                            className="mt-1 w-full p-3 border border-gray-300 rounded-lg"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Điểm đến (Destination)</label>
                        <input
                            type="text"
                            placeholder="Đà Lạt"
                            value={destination}
                            onChange={(e) => setDestination(e.target.value)}
                            required
                            className="mt-1 w-full p-3 border border-gray-300 rounded-lg"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Thời gian (Giờ)</label>
                        <input
                            type="number"
                            placeholder="8"
                            value={durationHours}
                            onChange={(e) => setDurationHours(e.target.value)}
                            required
                            className="mt-1 w-full p-3 border border-gray-300 rounded-lg"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Khoảng cách (Km)</label>
                        <input
                            type="number"
                            placeholder="300"
                            value={distanceKm}
                            onChange={(e) => setDistanceKm(e.target.value)}
                            className="mt-1 w-full p-3 border border-gray-300 rounded-lg"
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition"
                    >
                        Tạo Tuyến
                    </button>
                </form>
            </Modal>

            {/* Bảng danh sách */}
            {loading && <p>Đang tải danh sách tuyến...</p>}
            {!loading && !error && (
                <div className="overflow-x-auto shadow-md rounded-lg">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Điểm đi</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Điểm đến</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Thời gian (Giờ)</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Khoảng cách (Km)</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Hành động</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {routes.map((route) => (
                                <tr key={route._id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{route.origin}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{route.destination}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{route.durationHours}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{route.distanceKm}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <button
                                            onClick={() => handleDeleteRoute(route._id)}
                                            className="text-red-600 hover:text-red-800"
                                            title="Xóa tuyến"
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

export default AdminRoutePage;