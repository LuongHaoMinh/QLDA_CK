// Vị trí: backend/middleware/authMiddleware.js
// File này dùng để "bảo vệ" các route
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

// Middleware: Bảo vệ route (yêu cầu đăng nhập)
const protect = async (req, res, next) => {
    let token;
    
    // 1. Đọc token từ Authorization header (gửi từ apiService)
    const authHeader = req.headers.authorization;
    
    if (authHeader?.startsWith('Bearer ')) { // Sử dụng optional chaining
        try {
            // 2. Lấy token (Bỏ "Bearer ")
            token = authHeader.split(' ')[1];
            
            // 3. Xác thực token
            const secret = process.env.JWT_SECRET || 'your_default_secret_key_12345';
            const decoded = jwt.verify(token, secret);
            
            // 4. Lấy thông tin User từ DB (trừ mật khẩu)
            // Gán user vào req để các hàm sau có thể dùng
            req.user = await User.findById(decoded.userId).select('-password');
            
            if (!req.user) {
                res.status(401);
                return res.json({ message: 'Không tìm thấy người dùng.' });
            }

            next(); // Cho phép đi tiếp
            
        } catch (error) {
            console.error('Lỗi xác thực token:', error.message);
            res.status(401);
            return res.json({ message: 'Xác thực thất bại, token không hợp lệ.' });
        }
    } else {
        res.status(401);
        return res.json({ message: 'Xác thực thất bại, không có token.' });
    }
};

// Middleware: Kiểm tra Admin
const admin = (req, res, next) => {
    // Sử dụng optional chaining
    if (req.user?.role === 'admin') { 
        next(); // Là admin, cho đi tiếp
    } else {
        res.status(403); // 403 = Forbidden (Cấm)
        return res.json({ message: 'Không có quyền truy cập. Yêu cầu quyền Admin.' });
    }
};

export { protect, admin };