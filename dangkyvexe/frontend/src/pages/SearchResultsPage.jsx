// Vị trí: frontend/src/pages/SearchResultsPage.jsx
// Trang hiển thị kết quả
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom'; // Import hooks cần thiết
import { searchTrips } from '../services/apiService';

// Icon
const BusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 6v6m7-6v6"/><path d="M11 6L3 12v4c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2v-4L13 6H11Z"/><path d="M3 18v2"/><path d="M21 18v2"/></svg>;

// Component Loading
const LoadingSpinner = () => (
    <div className="flex justify-center items-center h-64 w-full">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-orange-500"></div>
    </div>
);

// Hàm định dạng giờ khởi hành
const formatTime = (timeString) => {
    // timeString có dạng HH:MM
    return timeString;
}


const SearchResultsPage = () => { // ĐÃ BỎ props: navigate, searchParams
    
    // SỬ DỤNG HOOKS
    const navigate = useNavigate();
    const location = useLocation();
    const query = new URLSearchParams(location.search);
    
    // Lấy thông tin từ URL
    const origin = query.get('from');
    const destination = query.get('to');
    const date = query.get('date');


    // State
    const [trips, setTrips] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Tự động gọi API khi URL thay đổi (Do HomePage chuyển hướng)
    useEffect(() => {
        // Kiểm tra thông tin
        if (!origin || !destination || !date) {
            setError("Thông tin tìm kiếm không hợp lệ.");
            setLoading(false);
            return;
        }

        const fetchTrips = async () => {
            try {
                setLoading(true);
                setError(null);
                
                // Gọi API service
                const data = await searchTrips(origin, destination, date);
                
                if (Array.isArray(data)) {
                    setTrips(data);
                } else {
                    // Xử lý trường hợp backend trả về { message: '...' } (dù 200)
                    setTrips([]);
                    setError(data.message || 'Không tìm thấy chuyến xe.');
                }
            } catch (err) {
                console.error("Lỗi fetchTrips:", err);
                setTrips([]);
                // Lỗi 404/500 từ server
                setError(err.response?.data?.message || err.message || "Lỗi kết nối máy chủ."); 
            } finally {
                setLoading(false);
            }
        };

        fetchTrips();
        
    }, [origin, destination, date]); 

    const handleSelectTrip = (trip) => {
        // Giai đoạn tiếp theo: navigate('/booking', { state: { tripId: trip._id } });
        alert(`Đã chọn chuyến ${trip.route.origin} -> ${trip.route.destination} lúc ${trip.departureTime}`);
    };

    // --- Render ---

    // Hiển thị loading
    if (loading) {
        return <LoadingSpinner />;
    }

    // Hiển thị lỗi
    if (error) {
        return (
            <div className="bg-white p-8 rounded-lg shadow-lg text-center max-w-xl mx-auto">
                <h2 className="text-2xl font-bold text-red-600 mb-4">Đã xảy ra lỗi</h2>
                <p className="text-lg">{error}</p>
                <button
                    onClick={() => navigate('/')} // Chuyển về trang chủ
                    className="mt-6 bg-orange-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-orange-700"
                >
                    Thử tìm lại
                </button>
            </div>
        );
    }

    // Hiển thị kết quả
    return (
        <div className="max-w-4xl mx-auto">
            <div className="mb-6 bg-white p-6 rounded-xl shadow-md">
                <h1 className="text-3xl font-bold text-gray-900">Kết quả tìm kiếm</h1>
                <p className="text-xl text-gray-600 font-semibold mt-1">
                    {origin} &rarr; {destination}
                </p>
                <p className="text-gray-500 text-sm">Ngày đi: {new Date(date).toLocaleDateString('vi-VN')}</p>
            </div>

            {trips.length === 0 ? (
                <p className="text-center text-gray-600 text-lg p-10 bg-white rounded-xl shadow-md">Không tìm thấy chuyến xe nào phù hợp với yêu cầu.</p>
            ) : (
                <div className="space-y-4">
                    {trips.map(trip => (
                        <div key={trip._id || trip.id} className="border border-gray-200 bg-white rounded-xl p-6 flex flex-col md:flex-row justify-between items-center transition hover:shadow-lg">
                            
                            {/* Cột 1: Giờ và Tuyến */}
                            <div className="flex items-center space-x-4 mb-4 md:mb-0 md:w-1/3">
                                <BusIcon className="text-orange-600 w-8 h-8"/>
                                <div>
                                    <p className="text-2xl font-bold text-gray-900">{formatTime(trip.departureTime)}</p>
                                    {/* Trip.route được populate */}
                                    <p className="text-gray-500 text-sm">{trip.route.origin} &rarr; {trip.route.destination}</p>
                                </div>
                            </div>
                            
                            {/* Cột 2: Thông tin Xe */}
                            <div className="text-center md:text-left mb-4 md:mb-0 md:w-1/3">
                                <p className="font-semibold text-gray-700">{trip.bus.busType}</p>
                                <p className="text-sm text-gray-500">Còn {trip.availableSeats || (trip.bus.totalSeats - trip.bookedSeats.length)} ghế</p>
                                <p className="text-xs text-gray-400">Thời gian: {trip.route.durationHours} giờ</p>
                            </div>

                            {/* Cột 3: Giá và Nút Đặt */}
                            <div className="text-center md:text-right md:w-1/3">
                                <p className="text-2xl font-extrabold text-orange-700">
                                    {trip.price.toLocaleString('vi-VN')} VNĐ
                                </p>
                                <button
                                    onClick={() => handleSelectTrip(trip)}
                                    className="mt-2 bg-orange-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-orange-700 transition duration-300"
                                >
                                    Chọn chuyến
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default SearchResultsPage;