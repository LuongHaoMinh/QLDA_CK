// Vị trí: frontend/src/pages/admin/AdminTripPage.jsx
import React, { useState, useEffect } from 'react';
import { 
    adminGetTrips, 
    adminCreateTrip, 
    adminDeleteTrip,
    adminGetRoutes, // Cần để lấy danh sách Tuyến
    adminGetBuses   // Cần để lấy danh sách Xe
} from '../../services/apiService';
import Modal from '../../components/Modal';

// Icon Thùng rác (Xóa)
const TrashIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12.154 0c-1.357 0-2.663.229-3.91.642M6.75 6H17.25m-10.5 0V4.5A2.25 2.25 0 0 1 8.25 2.25h7.5A2.25 2.25 0 0 1 18 4.5V6m-10.5 0h10.5" />
    </svg>
);

const AdminTripPage = () => {
    const [trips, setTrips] = useState([]);
    const [routes, setRoutes] = useState([]); // Danh sách tuyến
    const [buses, setBuses] = useState([]); // Danh sách xe
    
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showModal, setShowModal] = useState(false);

    // State cho form
    const [routeId, setRouteId] = useState('');
    const [busId, setBusId] = useState('');
    const [departureDate, setDepartureDate] = useState('');
    const [departureTime, setDepartureTime] = useState('');
    const [price, setPrice] = useState('');

    // 1. Tải tất cả dữ liệu (Chuyến, Tuyến, Xe)
    const fetchData = async () => {
        setLoading(true);
        setError(null);
        try {
            // Chạy song song 3 API
            const [tripsData, routesData, busesData] = await Promise.all([
                adminGetTrips(),
                adminGetRoutes(),
                adminGetBuses()
            ]);
            setTrips(tripsData);
            setRoutes(routesData);
            setBuses(busesData);
        } catch (err) {
            setError(err.message);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchData();
    }, []);

    // 2. Xử lý Thêm Chuyến
    const handleAddTrip = async (e) => {
        e.preventDefault();
        setError(null);
        try {
            const newTrip = await adminCreateTrip({ 
                routeId, 
                busId, 
                departureDate,
                departureTime,
                price: Number(price)
            });
            // Tải lại toàn bộ dữ liệu (vì trip mới cần populate)
            fetchData();
            setShowModal(false);
            // Reset form
            setRouteId('');
            setBusId('');
            setDepartureDate('');
            setDepartureTime('');
            setPrice('');
        } catch (err) {
            setError(err.message);
        }
    };

    // 3. Xử lý Xóa Chuyến
    const handleDeleteTrip = async (tripId) => {
        if (!window.confirm("Bạn có chắc muốn xóa chuyến xe này?")) {
            return;
        }
        try {
            await adminDeleteTrip(tripId);
            fetchData(); // Tải lại danh sách
        } catch (err) {
            setError(err.message);
        }
    };


    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-900">
                    Quản lý Chuyến xe
                </h1>
                <button
                    onClick={() => setShowModal(true)}
                    className="bg-orange-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-orange-700 transition"
                >
                    + Thêm Chuyến mới
                </button>
            </div>

            {/* Modal Thêm mới */}
            <Modal show={showModal} onClose={() => setShowModal(false)} title="Tạo Chuyến xe mới">
                <form onSubmit={handleAddTrip} className="space-y-4">
                    {error && <p className="text-red-500 text-center">{error}</p>}
                    
                    <label className="block text-sm font-medium text-gray-700">Chọn Tuyến xe</label>
                    <select
                        value={routeId}
                        onChange={(e) => setRouteId(e.target.value)}
                        required
                        className="w-full p-3 border border-gray-300 rounded-lg"
                    >
                        <option value="">-- Chọn Tuyến xe --</option>
                        {routes.map(route => (
                            <option key={route._id} value={route._id}>
                                {route.origin} &rarr; {route.destination}
                            </option>
                        ))}
                    </select>

                    <label className="block text-sm font-medium text-gray-700">Chọn Xe</label>
                    <select
                        value={busId}
                        onChange={(e) => setBusId(e.target.value)}
                        required
                        className="w-full p-3 border border-gray-300 rounded-lg"
                    >
                        <option value="">-- Chọn Xe --</option>
                        {buses.map(bus => (
                            <option key={bus._id} value={bus._id}>
                                {bus.licensePlate} ({bus.busType})
                            </option>
                        ))}
                    </select>

                    <label className="block text-sm font-medium text-gray-700">Ngày đi</label>
                    <input
                        type="date"
                        value={departureDate}
                        onChange={(e) => setDepartureDate(e.target.value)}
                        required
                        className="w-full p-3 border border-gray-300 rounded-lg"
                    />
                    
                    <label className="block text-sm font-medium text-gray-700">Giờ đi</label>
                    <input
                        type="time"
                        value={departureTime}
                        onChange={(e) => setDepartureTime(e.target.value)}
                        required
                        className="w-full p-3 border border-gray-300 rounded-lg"
                    />
                    
                    <label className="block text-sm font-medium text-gray-700">Giá vé (VNĐ)</label>
                    <input
                        type="number"
                        placeholder="Giá vé (VNĐ)"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        required
                        className="w-full p-3 border border-gray-300 rounded-lg"
                    />
                    
                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition"
                    >
                        Tạo Chuyến
                    </button>
                </form>
            </Modal>

            {/* Bảng danh sách */}
            {loading && <p>Đang tải danh sách chuyến...</p>}
            {!loading && !error && (
                <div className="overflow-x-auto shadow-md rounded-lg">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tuyến</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Ngày đi</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Giờ đi</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Xe (Biển số)</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Giá vé</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Hành động</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {trips.map((trip) => (
                                <tr key={trip._id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                        {/* Kiểm tra nếu 'route' được populate */}
                                        {trip.route?.origin ? 
                                            `${trip.route.origin} \u2192 ${trip.route.destination}` : 
                                            'N/A'}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                                        {/* Hiển thị ngày (cần xử lý múi giờ) */}
                                        {new Date(trip.departureDate.replace(/-/g, '/')).toLocaleDateString('vi-VN')}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{trip.departureTime}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                                        {trip.bus?.licensePlate || 'N/A'}
                                    </td>
                                     <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-orange-600">
                                        {trip.price.toLocaleString('vi-VN')} VNĐ
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <button
                                            onClick={() => handleDeleteTrip(trip._id)}
                                            className="text-red-600 hover:text-red-800"
                                            title="Xóa chuyến"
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

export default AdminTripPage;