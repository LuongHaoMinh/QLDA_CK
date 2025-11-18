// Vị trí: backend/models/Trip.js
// Model Quản lý Chuyến xe
import mongoose from 'mongoose';

const tripSchema = new mongoose.Schema({
    route: { // Tham chiếu đến Tuyến xe (Route ID)
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Route', // Tên Model Tuyến xe
        required: true,
    },
    bus: { // Tham chiếu đến Xe (Bus ID)
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Bus', // Tên Model Xe
        required: true,
    },
    departureDate: { // Ngày khởi hành (YYYY-MM-DD)
        type: String,
        required: true,
    },
    departureTime: { // Giờ khởi hành (HH:MM)
        type: String,
        required: true,
    },
    price: { // Đơn giá vé
        type: Number,
        required: true,
    },
    bookedSeats: { // Danh sách các ghế đã được đặt (Ví dụ: ['A1', 'A2'])
        type: [String],
        default: [],
    },
}, {
    timestamps: true,
});

// Virtual Property: Tính toán số ghế trống
tripSchema.virtual('availableSeats').get(function() {
    // Nếu bus chưa được populate, ta không thể tính
    if (!this.bus || !this.bus.totalSeats) {
        return null; 
        // Khi gọi API, chúng ta phải .populate('bus')
    }
    return this.bus.totalSeats - this.bookedSeats.length;
});

// Giúp JSON hiển thị virtual property
tripSchema.set('toJSON', { virtuals: true });
tripSchema.set('toObject', { virtuals: true });


const Trip = mongoose.model('Trip', tripSchema);

export default Trip;