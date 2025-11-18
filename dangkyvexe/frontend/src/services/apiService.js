// Vị trí: frontend/src/services/apiService.js
// ĐÂY LÀ BẢN CẬP NHẬT LỚN (Thêm CRUD Admin)
import axios from 'axios';

// 1. Tạo API client
const apiClient = axios.create({
    baseURL: 'http://localhost:5000/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

// 2. Tự động đính kèm Token vào MỌI request
apiClient.interceptors.request.use(
    (config) => {
        let auth = null;
        try {
            const storedAuth = localStorage.getItem('auth');
            if (storedAuth) {
                auth = JSON.parse(storedAuth);
            }
        } catch (error) {
            console.error("Lỗi đọc auth từ localStorage:", error);
        }

        if (auth && auth.token) {
            config.headers['Authorization'] = `Bearer ${auth.token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// 3. Xử lý lỗi (Đặc biệt là lỗi 401/403)
apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        const message = error.response?.data?.message || error.message || 'Lỗi không xác định';
        
        if (error.response && (error.response.status === 401 || error.response.status === 403)) {
            console.error(`Lỗi ${error.response.status} - Xác thực/Phân quyền thất bại`);
            // Tự động logout nếu token hỏng
            if (message.includes('token')) {
                 localStorage.removeItem('auth');
                 window.location.href = '/login'; 
            }
        }
        
        return Promise.reject(new Error(message));
    }
);


// --- API Functions (Public) ---

export const apiPing = async () => {
    const response = await apiClient.get('/ping');
    return response.data;
};

export const searchTrips = async (origin, destination, date) => {
    // Sửa payload để khớp GĐ 5 (từ 'from'/'to' về 'origin'/'destination')
    const response = await apiClient.post('/trips/search', {
        origin,
        destination,
        date
    });
    return response.data;
};

export const registerUser = async (email, password, fullName) => {
    const response = await apiClient.post('/auth/register', { 
        email, 
        password, 
        fullName 
    });
    return response.data; // Trả về { token, user }
};

export const loginUser = async (email, password) => {
    const response = await apiClient.post('/auth/login', { 
        email, 
        password 
    });
    return response.data; // Trả về { token, user }
};

export const logoutUser = async () => {
    const response = await apiClient.post('/auth/logout');
    return response.data;
};


// --- API Functions (Private - User) ---

export const getUserProfile = async () => {
    const response = await apiClient.get('/users/profile');
    return response.data;
};

export const updateUserProfile = async (profileData) => {
    const response = await apiClient.put('/users/profile', profileData);
    return response.data;
};

export const changePassword = async (currentPassword, newPassword) => {
    const response = await apiClient.put('/users/profile/password', {
        currentPassword,
        newPassword
    });
    return response.data;
};

// --- (GIAI ĐOẠN 5 - ADMIN) ---

// === Quản lý Tuyến xe (Routes) ===
export const adminGetRoutes = async () => {
    const response = await apiClient.get('/routes');
    return response.data;
};

export const adminCreateRoute = async (routeData) => {
    const response = await apiClient.post('/routes', routeData);
    return response.data;
};

export const adminDeleteRoute = async (routeId) => {
    const response = await apiClient.delete(`/routes/${routeId}`);
    return response.data;
};

// === Quản lý Xe (Buses) ===
export const adminGetBuses = async () => {
    const response = await apiClient.get('/buses');
    return response.data;
};

export const adminCreateBus = async (busData) => {
    const response = await apiClient.post('/buses', busData);
    return response.data;
};

export const adminDeleteBus = async (busId) => {
    const response = await apiClient.delete(`/buses/${busId}`);
    return response.data;
};

// === Quản lý Chuyến xe (Trips) ===
export const adminGetTrips = async () => {
    const response = await apiClient.get('/trips');
    return response.data;
};

export const adminCreateTrip = async (tripData) => {
    const response = await apiClient.post('/trips', tripData);
    return response.data;
};

export const adminDeleteTrip = async (tripId) => {
    const response = await apiClient.delete(`/trips/${tripId}`);
    return response.data;
};

// === Quản lý Người dùng (Users) ===
export const adminGetUsers = async () => {
    const response = await apiClient.get('/users');
    return response.data;
};

export const adminDeleteUser = async (userId) => {
    const response = await apiClient.delete(`/users/${userId}`);
    return response.data;
};