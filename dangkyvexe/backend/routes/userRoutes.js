// Vị trí: backend/routes/userRoutes.js
import express from 'express';
import User from '../models/User.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// === CÁC ROUTE CẦN ĐĂNG NHẬP (dùng 'protect') ===

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private (Cần 'protect')
router.get('/profile', protect, async (req, res) => {
    // req.user được gán từ middleware 'protect'
    if (req.user) {
        res.status(200).json(req.user);
    } else {
        res.status(404);
        res.json({ message: 'Không tìm thấy người dùng.' });
    }
});

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private (Cần 'protect')
router.put('/profile', protect, async (req, res) => {
    try {
        const user = await User.findById(req.user._id);

        if (user) {
            user.fullName = req.body.fullName || user.fullName;
            user.phone = req.body.phone || user.phone;

            const updatedUser = await user.save();
            
            res.status(200).json({
                _id: updatedUser._id,
                fullName: updatedUser.fullName,
                email: updatedUser.email,
                phone: updatedUser.phone,
                role: updatedUser.role,
            });
        } else {
            res.status(404);
            res.json({ message: 'Không tìm thấy người dùng.' });
        }
    } catch (error) {
        console.error("Lỗi cập nhật profile:", error);
        res.status(500).json({ message: 'Lỗi máy chủ khi cập nhật thông tin.' });
    }
});

// @desc    Change user password
// @route   PUT /api/users/profile/password
// @access  Private (Cần 'protect')
router.put('/profile/password', protect, async (req, res) => {
    const { currentPassword, newPassword } = req.body;
    
    if (!currentPassword || !newPassword) {
         res.status(400).json({ message: 'Vui lòng nhập đủ mật khẩu cũ và mới.' });
         return;
    }

    try {
        const user = await User.findById(req.user._id);

        // Kiểm tra mật khẩu cũ
        if (!user || !(await user.matchPassword(currentPassword))) {
            res.status(401);
            return res.json({ message: 'Mật khẩu cũ không đúng.' });
        }
        
        // Cập nhật mật khẩu mới (Hàm hash 'pre-save' sẽ tự chạy)
        user.password = newPassword;
        await user.save();
        
        res.status(200).json({ message: 'Đổi mật khẩu thành công.' });
    } catch (error) {
        console.error("Lỗi đổi mật khẩu:", error);
        res.status(500).json({ message: 'Lỗi máy chủ khi đổi mật khẩu.' });
    }
});


// === CÁC ROUTE ADMIN (dùng 'protect' và 'admin') ===

// @desc    Get all users (Admin only)
// @route   GET /api/users
// @access  Private/Admin
router.get('/', protect, admin, async (req, res) => {
    try {
        const users = await User.find({}).select('-password');
        res.status(200).json(users);
    } catch (error) {
        console.error("Lỗi lấy danh sách users:", error);
        res.status(500).json({ message: 'Lỗi máy chủ khi lấy danh sách người dùng.' });
    }
});

// @desc    Delete user (Admin only)
// @route   DELETE /api/users/:id
// @access  Private/Admin
router.delete('/:id', protect, admin, async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (user) {
            if (user.role === 'admin') {
                res.status(400).json({ message: 'Không thể xóa tài khoản Admin.'});
                return;
            }
            await User.deleteOne({ _id: user._id });
            res.status(200).json({ message: 'Xóa người dùng thành công.' });
        } else {
            res.status(404).json({ message: 'Không tìm thấy người dùng.'});
        }
    } catch (error) {
        console.error("Lỗi xóa user:", error);
        res.status(500).json({ message: 'Lỗi máy chủ khi xóa người dùng.' });
    }
});

export default router;