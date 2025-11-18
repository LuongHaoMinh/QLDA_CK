// Vị trí: backend/routes/busRoutes.js
// ROUTE CRUD cho Xe (Chỉ Admin)
import express from 'express';
import Bus from '../models/Bus.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// === Admin Routes (CRUD) ===

// @desc    Lấy tất cả các xe & Tạo xe mới
// @route   GET /api/buses/ | POST /api/buses/
// @access  Private/Admin
router.route('/')
    .get(protect, admin, async (req, res) => {
        try {
            const buses = await Bus.find({});
            res.status(200).json(buses);
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Lỗi máy chủ khi lấy danh sách xe.' });
        }
    })
    .post(protect, admin, async (req, res) => {
        const { licensePlate, busType, totalSeats, driverName } = req.body;

        try {
            const bus = await Bus.create({
                licensePlate,
                busType,
                totalSeats,
                driverName,
            });
            res.status(201).json(bus);
        } catch (error) {
            console.error(error);
            // Mã lỗi 11000 là lỗi unique key (trùng Biển số)
            if (error.code === 11000) {
                res.status(400).json({ message: 'Biển số xe đã tồn tại.' });
            } else {
                res.status(400).json({ message: 'Thông tin xe không hợp lệ.' });
            }
        }
    });

// @desc    Lấy, Cập nhật, Xóa xe theo ID
// @route   GET, PUT, DELETE /api/buses/:id
// @access  Private/Admin
router.route('/:id')
    .get(protect, admin, async (req, res) => {
        try {
            const bus = await Bus.findById(req.params.id);
            if (bus) {
                res.status(200).json(bus);
            } else {
                res.status(404).json({ message: 'Không tìm thấy xe.' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Lỗi máy chủ.' });
        }
    })
    .put(protect, admin, async (req, res) => {
        try {
            const bus = await Bus.findById(req.params.id);
            if (bus) {
                bus.licensePlate = req.body.licensePlate || bus.licensePlate;
                bus.busType = req.body.busType || bus.busType;
                bus.totalSeats = req.body.totalSeats || bus.totalSeats;
                bus.driverName = req.body.driverName || bus.driverName;
                bus.status = req.body.status || bus.status;

                const updatedBus = await bus.save();
                res.status(200).json(updatedBus);
            } else {
                res.status(404).json({ message: 'Không tìm thấy xe.' });
            }
        } catch (error) {
            console.error(error);
            res.status(400).json({ message: 'Cập nhật thông tin xe thất bại.' });
        }
    })
    .delete(protect, admin, async (req, res) => {
        try {
             const result = await Bus.deleteOne({ _id: req.params.id });
             if (result.deletedCount === 0) {
                 return res.status(404).json({ message: 'Không tìm thấy xe.' });
             }
            res.status(200).json({ message: 'Xóa xe thành công.' });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Lỗi máy chủ khi xóa xe.' });
        }
    });

export default router;