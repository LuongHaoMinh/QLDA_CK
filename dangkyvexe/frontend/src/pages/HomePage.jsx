// Vị trí: frontend/src/pages/HomePage.jsx
// Đây là Form tìm kiếm (Trang chủ)
import React, { useState } from 'react'; // Chỉ giữ lại useState
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
    // Không cần pingStatus hay useEffect nữa
    const [origin, setOrigin] = useState('TP. Hồ Chí Minh');
    const [destination, setDestination] = useState('Đà Lạt');
    const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]); // Mặc định hôm nay
    
    const navigate = useNavigate();

    // Hàm xử lý Submit Form
    const handleSearch = (e) => {
        e.preventDefault();
        if (!origin || !destination || !date) {
            alert('Vui lòng chọn đủ thông tin Điểm đi, Điểm đến và Ngày đi.');
            return;
        }
        
        // Chuyển hướng sang trang kết quả
        const query = new URLSearchParams({
            from: origin,
            to: destination,
            date: date
        }).toString();

        navigate(`/search?${query}`);
    };

    return (
        <div className="w-full max-w-2xl mx-auto bg-white rounded-xl shadow-2xl overflow-hidden">
            <div className="bg-orange-600 p-6">
                <h1 className="text-3xl font-bold text-white text-center">
                    Tìm vé xe Phương Trang
                </h1>
            </div>

            <form onSubmit={handleSearch} className="p-8 space-y-6">
                {/* Điểm đi */}
                <div className="flex flex-col">
                    <label htmlFor="origin" className="text-sm font-semibold text-gray-600 mb-2">Điểm đi</label>
                    <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" /></svg>
                        </span>
                        <select
                            id="origin"
                            value={origin}
                            onChange={(e) => setOrigin(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 appearance-none"
                        >
                            <option>TP. Hồ Chí Minh</option>
                            <option>Đà Lạt</option>
                            <option>Cần Thơ</option>
                            <option>Nha Trang</option>
                        </select>
                    </div>
                </div>

                {/* Điểm đến */}
                <div className="flex flex-col">
                    <label htmlFor="destination" className="text-sm font-semibold text-gray-600 mb-2">Điểm đến</label>
                    <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" /></svg>
                        </span>
                        <select
                            id="destination"
                            value={destination}
                            onChange={(e) => setDestination(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 appearance-none"
                        >
                            <option>Đà Lạt</option>
                            <option>TP. Hồ Chí Minh</option>
                            <option>Cần Thơ</option>
                            <option>Nha Trang</option>
                        </select>
                    </div>
                </div>

                {/* Ngày đi */}
                <div className="flex flex-col">
                    <label htmlFor="date" className="text-sm font-semibold text-gray-600 mb-2">Ngày đi</label>
                    <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5" /></svg>
                        </span>
                        <input
                            type="date"
                            id="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                        />
                    </div>
                </div>

                {/* Nút Tìm kiếm */}
                <button
                    type="submit"
                    className="w-full bg-orange-600 text-white text-lg font-bold py-4 rounded-lg hover:bg-orange-700 transition duration-300 flex items-center justify-center space-x-2"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" /></svg>
                    <span>Tìm chuyến</span>
                </button>
            </form>
        </div>
    );
};

export default HomePage;