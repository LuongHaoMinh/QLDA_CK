// Vị trí: backend/models/Route.js
// Model Quản lý Tuyến xe (Ví dụ: TP.HCM -> Đà Lạt)
import mongoose from 'mongoose';

const routeSchema = new mongoose.Schema({
    origin: { // Điểm đi
        type: String,
        required: true,
        trim: true,
    },
    destination: { // Điểm đến
        type: String,
        required: true,
        trim: true,
    },
    distanceKm: { // Khoảng cách (để tham khảo)
        type: Number,
        required: false,
    },
    durationHours: { // Thời gian di chuyển dự kiến
        type: Number,
        required: true,
    }
}, {
    timestamps: true,
});

// Ngăn tạo tuyến trùng lặp (TP.HCM -> Đà Lạt)
routeSchema.index({ origin: 1, destination: 1 }, { unique: true });

const Route = mongoose.model('Route', routeSchema);

export default Route;