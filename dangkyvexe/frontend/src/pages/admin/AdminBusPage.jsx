// Vị trí: frontend/src/pages/admin/AdminBusPage.jsx
import React, { useState, useEffect } from 'react';
import { adminGetBuses, adminCreateBus, adminDeleteBus } from '../../services/apiService';
import Modal from '../../components/Modal';

// Icon Thùng rác (Xóa)
const TrashIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12.154 0c-1.357 0-2.663.229-3.91.642M6.75 6H17.25m-10.5 0V4.5A2.25 2.25 0 0 1 8.25 2.25h7.5A2.25 2.25 0 0 1 18 4.5V6m-10.5 0h10.5" />
    </svg>
);

const AdminBusPage = () => {
    const [buses, setBuses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showModal, setShowModal] = useState(false);

    // State cho form
    const [licensePlate, setLicensePlate] = useState('');
    const [busType, setBusType] = useState('Giường nằm 40 chỗ');
    const [totalSeats, setTotalSeats] = useState(40);
    const [driverName, setDriverName] = useState('');

    // 1. Tải danh sách xe
    const fetchBuses = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await adminGetBuses();
            setBuses(data);
        } catch (err) {
            setError(err.message);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchBuses();
    }, []);

    // 2. Xử lý Thêm Xe
    const handleAddBus = async (e) => {
        e.preventDefault();
        setError(null);
        try {
            const newBus = await adminCreateBus({ 
                licensePlate, 
                busType, 
                totalSeats: Number(totalSeats),
                driverName
            });
            setBuses([...buses, newBus]);
            // Reset form
            setLicensePlate('');
            setBusType('Giường nằm 40 chỗ');
            setTotalSeats(40);
            setDriverName('');
            setShowModal(false);
        } catch (err) {
            setError(err.message); // Hiển thị lỗi (vd: Biển số trùng)
        }
    };

    // 3. Xử lý Xóa Xe
    const handleDeleteBus = async (busId) => {
        if (!window.confirm("Bạn có chắc muốn xóa xe này? (Xóa xe có thể ảnh hưởng đến các chuyến xe tương lai)")) {
            return;
        }
        try {
            await adminDeleteBus(busId);
            fetchBuses(); // Tải lại danh sách
        } catch (err) {
            setError(err.message);
        }
    };


    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-900">
                    Quản lý Xe
                </h1>
                <button
                    onClick={() => setShowModal(true)}
                    className="bg-orange-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-orange-700 transition"
                >
                    + Thêm Xe mới
                </button>
            </div>

            {/* Modal Thêm mới */}
            <Modal show={showModal} onClose={() => setShowModal(false)} title="Tạo Xe mới">
                <form onSubmit={handleAddBus} className="space-y-4">
                    {error && <p className="text-red-500 text-center">{error}</p>}
                    
                    <label className="block text-sm font-medium text-gray-700">Biển số xe</label>
                    <input
                        type="text"
                        placeholder="Biển số xe (vd: 51B-123.45)"
                        value={licensePlate}
                        onChange={(e) => setLicensePlate(e.target.value)}
                        required
                        className="w-full p-3 border border-gray-300 rounded-lg"
                    />
                    
                    <label className="block text-sm font-medium text-gray-700">Loại xe</label>
                    <select
                        value={busType}
                        onChange={(e) => {
                            setBusType(e.target.value);
                            // Tự động cập nhật số ghế
                            if (e.target.value === 'Giường nằm 40 chỗ') setTotalSeats(40);
                            if (e.target.value === 'Limousine 20 chỗ') setTotalSeats(20);
                            if (e.target.value === 'Ghế ngồi 29 chỗ') setTotalSeats(29);
                        }}
                        className="w-full p-3 border border-gray-300 rounded-lg"
                    >
                        <option>Giường nằm 40 chỗ</option>
                        <option>Limousine 20 chỗ</option>
                        <option>Ghế ngồi 29 chỗ</option>
                    </select>
                    
                    <label className="block text-sm font-medium text-gray-700">Tổng số ghế</label>
                    <input
                        type="number"
                        placeholder="Tổng số ghế"
                        value={totalSeats}
                        onChange={(e) => setTotalSeats(e.target.value)}
                        required
                        className="w-full p-3 border border-gray-300 rounded-lg"
                    />
                    
                    <label className="block text-sm font-medium text-gray-700">Tên tài xế (Tùy chọn)</label>
                     <input
                        type="text"
                        placeholder="Tên tài xế (Tùy chọn)"
                        value={driverName}
                        onChange={(e) => setDriverName(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg"
                    />
                    
                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition"
                    >
                        Tạo Xe
                    </button>
                </form>
            </Modal>

            {/* Bảng danh sách */}
            {loading && <p>Đang tải danh sách xe...</p>}
            {!loading && !error && (
                <div className="overflow-x-auto shadow-md rounded-lg">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Biển số</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Loại xe</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Số ghế</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tài xế</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Hành động</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {buses.map((bus) => (
                                <tr key={bus._id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{bus.licensePlate}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{bus.busType}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{bus.totalSeats}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{bus.driverName || 'N/A'}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <button
                                            onClick={() => handleDeleteBus(bus._id)}
                                            className="text-red-600 hover:text-red-800"
                                            title="Xóa xe"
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

export default AdminBusPage;