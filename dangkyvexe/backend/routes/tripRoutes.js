// Vị trí: backend/routes/tripRoutes.js
import express from 'express';
import Trip from '../models/Trip.js';
import Bus from '../models/Bus.js'; // Cần thiết để lấy totalSeats
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Helper function để populate Bus và Route
const populateOptions = [
    { path: 'route', select: 'origin destination durationHours' }, // Chỉ lấy các trường cần thiết
    { path: 'bus', select: 'licensePlate busType totalSeats' }
];

// @desc    Tìm kiếm chuyến xe (Dành cho Khách hàng)
// @route   POST /api/trips/search
// @access  Public
router.post('/search', async (req, res) => {
    const { from, to, date } = req.body;

    // ... [Logic tìm kiếm cũ] ...
    // Giả lập tìm kiếm: Tìm kiếm chuyến xe có Route tương ứng
    try {
        const trips = await Trip.find({})
            .populate(populateOptions); 
        
        // Lọc kết quả dựa trên Route (origin, destination) và Date
        const filteredTrips = trips.filter(trip => 
            trip.route && 
            trip.route.origin.includes(from) && 
            trip.route.destination.includes(to) &&
            trip.departureDate === date // Ngày phải khớp chính xác
        );

        if (filteredTrips.length > 0) {
            // Trả về kết quả
            res.status(200).json(filteredTrips);
        } else {
            // Trường hợp không tìm thấy
            res.status(200).json({ message: 'Không tìm thấy chuyến xe nào phù hợp.' });
        }

    } catch (error) {
        console.error("Lỗi tìm kiếm chuyến xe:", error);
        res.status(500).json({ message: 'Lỗi máy chủ khi tìm kiếm chuyến xe.' });
    }
});


// === Admin Routes (CRUD) ===

// @desc    Lấy tất cả chuyến xe & Tạo chuyến xe mới
// @route   GET /api/trips/ | POST /api/trips/
// @access  Private/Admin
router.route('/')
    .get(protect, admin, async (req, res) => {
        try {
            const trips = await Trip.find({})
                .populate(populateOptions);
            res.status(200).json(trips);
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Lỗi máy chủ khi lấy chuyến xe.' });
        }
    })
    .post(protect, admin, async (req, res) => {
        const { routeId, busId, departureDate, departureTime, price } = req.body;
        
        // Validation cơ bản
        if (!routeId || !busId || !departureDate || !departureTime || !price) {
            return res.status(400).json({ message: 'Vui lòng điền đủ thông tin.' });
        }

        try {
            // Kiểm tra Bus và Route có tồn tại không
            const bus = await Bus.findById(busId);
            if (!bus) {
                return res.status(404).json({ message: 'Không tìm thấy xe được chọn.' });
            }

            // Tạo chuyến xe
            const trip = await Trip.create({
                route: routeId,
                bus: busId,
                departureDate,
                departureTime,
                price
            });

            // Populate kết quả trước khi trả về
            const newTrip = await Trip.findById(trip._id).populate(populateOptions);
            res.status(201).json(newTrip);

        } catch (error) {
            console.error(error);
            res.status(400).json({ message: 'Thông tin chuyến xe không hợp lệ.' });
        }
    });

// @desc    Cập nhật, Xóa chuyến xe theo ID
// @route   PUT, DELETE /api/trips/:id
// @access  Private/Admin
router.route('/:id')
    .put(protect, admin, async (req, res) => {
        try {
            const trip = await Trip.findById(req.params.id);
            if (trip) {
                // Chỉ cho phép admin thay đổi thông tin cơ bản
                trip.route = req.body.routeId || trip.route;
                trip.bus = req.body.busId || trip.bus;
                trip.departureDate = req.body.departureDate || trip.departureDate;
                trip.departureTime = req.body.departureTime || trip.departureTime;
                trip.price = req.body.price || trip.price;
                
                const updatedTrip = await trip.save();
                
                const responseTrip = await Trip.findById(updatedTrip._id).populate(populateOptions);
                res.status(200).json(responseTrip);
            } else {
                res.status(404).json({ message: 'Không tìm thấy chuyến xe.' });
            }
        } catch (error) {
            console.error(error);
            res.status(400).json({ message: 'Cập nhật chuyến xe thất bại.' });
        }
    })
    .delete(protect, admin, async (req, res) => {
        try {
            const result = await Trip.deleteOne({ _id: req.params.id });

            if (result.deletedCount === 0) {
                 return res.status(404).json({ message: 'Không tìm thấy chuyến xe.' });
            }
            res.status(200).json({ message: 'Xóa chuyến xe thành công.' });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Lỗi máy chủ khi xóa chuyến xe.' });
        }
    });

export default router;