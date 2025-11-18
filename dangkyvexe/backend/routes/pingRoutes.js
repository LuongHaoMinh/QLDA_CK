// Vị trí: backend/routes/pingRoutes.js
// Đây là file API chỉ để test "Ping-Pong"
import express from 'express';
const router = express.Router();

/*
 * @route   GET /api/ping
 * @desc    Test xem backend có "còn sống" hay không
 * @access  Public
 */
router.get('/', (req, res) => {
    // Nếu Frontend gọi /api/ping, Backend sẽ trả về "Pong!"
    res.json({ message: 'Pong!' });
});

export default router;