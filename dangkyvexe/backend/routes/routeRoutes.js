// Vị trí: backend/routes/routeRoutes.js
// ROUTE CRUD cho Tuyến xe (Chỉ Admin)
import express from 'express';
import Route from '../models/Route.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// === Admin Routes (CRUD) ===

// @desc    Lấy tất cả các tuyến & Tạo tuyến mới
// @route   GET /api/routes/ | POST /api/routes/
// @access  Private/Admin
router.route('/')
    .get(protect, admin, async (req, res) => {
        try {
            const routes = await Route.find({});
            res.status(200).json(routes);
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Lỗi máy chủ khi lấy tuyến xe.' });
        }
    })
    .post(protect, admin, async (req, res) => {
        const { origin, destination, durationHours, distanceKm } = req.body;

        try {
            const route = await Route.create({
                origin,
                destination,
                durationHours,
                distanceKm: distanceKm || 0,
            });
            res.status(201).json(route);
        } catch (error) {
            console.error(error);
            // Mã lỗi 11000 là lỗi unique key (trùng Tuyến)
            if (error.code === 11000) {
                res.status(400).json({ message: 'Tuyến xe đã tồn tại.' });
            } else {
                res.status(400).json({ message: 'Thông tin tuyến xe không hợp lệ.' });
            }
        }
    });

// @desc    Lấy, Cập nhật, Xóa tuyến xe theo ID
// @route   GET, PUT, DELETE /api/routes/:id
// @access  Private/Admin
router.route('/:id')
    .get(protect, admin, async (req, res) => {
        try {
            const route = await Route.findById(req.params.id);
            if (route) {
                res.status(200).json(route);
            } else {
                res.status(404).json({ message: 'Không tìm thấy tuyến xe.' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Lỗi máy chủ.' });
        }
    })
    .put(protect, admin, async (req, res) => {
        try {
            const route = await Route.findById(req.params.id);
            if (route) {
                route.origin = req.body.origin || route.origin;
                route.destination = req.body.destination || route.destination;
                route.durationHours = req.body.durationHours || route.durationHours;
                route.distanceKm = req.body.distanceKm !== undefined ? req.body.distanceKm : route.distanceKm;

                const updatedRoute = await route.save();
                res.status(200).json(updatedRoute);
            } else {
                res.status(404).json({ message: 'Không tìm thấy tuyến xe.' });
            }
        } catch (error) {
            console.error(error);
            res.status(400).json({ message: 'Cập nhật tuyến xe thất bại.' });
        }
    })
    .delete(protect, admin, async (req, res) => {
        try {
            const result = await Route.deleteOne({ _id: req.params.id });

            if (result.deletedCount === 0) {
                 return res.status(404).json({ message: 'Không tìm thấy tuyến xe.' });
            }
            res.status(200).json({ message: 'Xóa tuyến xe thành công.' });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Lỗi máy chủ khi xóa tuyến xe.' });
        }
    });

export default router;