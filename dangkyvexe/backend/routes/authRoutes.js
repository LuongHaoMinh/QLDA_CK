// Vị trí: backend/routes/authRoutes.js
import express from 'express';
import User from '../models/User.js';
import generateToken from '../utils/generateToken.js';

const router = express.Router();

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
router.post('/register', async (req, res) => {
    const { fullName, email, password } = req.body;

    try {
        // 1. Kiểm tra User tồn tại?
        const userExists = await User.findOne({ email });
        if (userExists) {
            res.status(400); // Bad Request
            return res.json({ message: 'Email đã được sử dụng.' });
        }

        // 2. Tạo User mới (Mật khẩu sẽ tự động hash nhờ 'pre-save' trong Model)
        const user = await User.create({
            fullName,
            email,
            password,
        });

        // 3. Nếu tạo thành công
        if (user) {
            // 4. Tạo token (KHÔNG set cookie, trả về JSON)
            const token = generateToken(res, user._id); 
            
            // 5. Trả về thông tin
            res.status(201).json({
                token: token,
                user: {
                    _id: user._id,
                    fullName: user.fullName,
                    email: user.email,
                    phone: user.phone,
                    role: user.role,
                }
            });
        } else {
            res.status(400);
            return res.json({ message: 'Thông tin người dùng không hợp lệ.' });
        }

    } catch (error) {
        res.status(500).json({ message: error.message || 'Lỗi máy chủ' });
    }
});

// @desc    Auth user & get token (Login)
// @route   POST /api/auth/login
// @access  Public
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        // 1. Tìm user
        const user = await User.findOne({ email });

        // 2. Kiểm tra user và mật khẩu
        if (user && (await user.matchPassword(password))) {
            // 3. Tạo token (KHÔNG set cookie, trả về JSON)
            const token = generateToken(res, user._id);
            
            // 4. Trả về thông tin
            res.status(200).json({
                token: token,
                user: {
                    _id: user._id,
                    fullName: user.fullName,
                    email: user.email,
                    phone: user.phone,
                    role: user.role,
                }
            });
        } else {
            res.status(401); // Unauthorized
            return res.json({ message: 'Email hoặc mật khẩu không đúng.' });
        }
    } catch (error) {
         res.status(500).json({ message: error.message || 'Lỗi máy chủ' });
    }
});

// @desc    Logout user / clear cookie
// @route   POST /api/auth/logout
// @access  Public
router.post('/logout', (req, res) => {
    // Vì chúng ta lưu token ở client (localStorage),
    // backend không cần làm gì cả.
    // Client (AuthContext) sẽ tự xóa token.
    res.status(200).json({ message: 'Đăng xuất thành công.' });
});

export default router;