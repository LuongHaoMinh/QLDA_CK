// Vị trí: backend/server.js
import 'dotenv/config'; // Load biến môi trường từ .env
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';

// Import Routes
import pingRoutes from './routes/pingRoutes.js';
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import tripRoutes from './routes/tripRoutes.js';
import routeRoutes from './routes/routeRoutes.js'; // NEW
import busRoutes from './routes/busRoutes.js';     // NEW

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

// --- Database Connection ---
const connectDB = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('Đã kết nối thành công đến MongoDB!');
    } catch (err) {
        console.error(`Lỗi kết nối MongoDB: ${err.message}`);
        // Thoát process nếu lỗi
        process.exit(1); 
    }
};

connectDB();

// --- Middleware ---
// Cho phép CORS từ frontend
app.use(cors({ origin: 'http://localhost:5173' })); 
// Body parser (để đọc JSON từ req.body)
app.use(express.json()); 
// Xử lý dữ liệu form url-encoded
app.use(express.urlencoded({ extended: true }));


// --- Routes ---
// Tuyến đường Ping (Kiểm tra server)
app.use('/api/ping', pingRoutes);

// Tuyến đường Xác thực (Đăng ký, Đăng nhập, Đăng xuất)
app.use('/api/auth', authRoutes);

// Tuyến đường Người dùng (Profile, Admin quản lý users)
app.use('/api/users', userRoutes);

// Tuyến đường Chuyến xe (Tìm kiếm, CRUD Admin)
app.use('/api/trips', tripRoutes);

// Tuyến đường Tuyến xe (CRUD Admin)
app.use('/api/routes', routeRoutes);

// Tuyến đường Xe (CRUD Admin)
app.use('/api/buses', busRoutes);


// --- Start Server ---
app.listen(PORT, () => console.log(`Backend server đang chạy tại http://localhost:${PORT}`));