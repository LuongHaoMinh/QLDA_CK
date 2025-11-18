// Vị trí: backend/models/Bus.js
// Model Quản lý Xe (Phương tiện)
import mongoose from 'mongoose';

const busSchema = new mongoose.Schema({
    licensePlate: { // Biển số xe
        type: String,
        required: true,
        unique: true,
        trim: true,
    },
    busType: { // Loại xe (Giường nằm 40, Limousine 20...)
        type: String,
        required: true,
        enum: ['Giường nằm 40 chỗ', 'Limousine 20 chỗ', 'Ghế ngồi 29 chỗ'],
    },
    totalSeats: { // Tổng số ghế
        type: Number,
        required: true,
    },
    driverName: { // Tên tài xế phụ trách
        type: String,
        required: false,
    },
    status: { // Trạng thái của xe (đang hoạt động, bảo trì)
        type: String,
        enum: ['Active', 'Maintenance', 'In Trip'],
        default: 'Active',
    }
}, {
    timestamps: true,
});

const Bus = mongoose.model('Bus', busSchema);

export default Bus;