// Vị trí: backend/utils/generateToken.js
import jwt from 'jsonwebtoken';

const generateToken = (res, userId) => {
    // 1. Tạo Token
    // JWT_SECRET và NODE_ENV nên được lưu trong file .env
    const secret = process.env.JWT_SECRET || 'your_default_secret_key_12345';
    
    const token = jwt.sign(
        { userId: userId }, // Dữ liệu muốn lưu vào token
        secret,             // Chữ ký bí mật
        { expiresIn: '30d' }  // Hết hạn sau 30 ngày
    );

    // 2. Lưu Token vào HTTP-Only Cookie
    // (An toàn hơn lưu trong localStorage, nhưng để test ta sẽ gửi về JSON)
    
    // Tạm thời tắt cookie, gửi token về JSON
    // res.cookie('jwt', token, {
    //     httpOnly: true,
    //     secure: process.env.NODE_ENV !== 'development', // Chỉ dùng HTTPS ở production
    //     sameSite: 'strict', // Ngăn chặn tấn công CSRF
    //     maxAge: 30 * 24 * 60 * 60 * 1000 // 30 ngày (ms)
    // });
    
    return token; // Trả về token để gửi trong JSON
};

export default generateToken;