import axios from 'axios';


const API_BASE_URL = 'http://localhost:5001/api';


const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const tokenManager = {
    /**
     * @param {string} token 
     */
    setToken: (token) => {
        localStorage.setItem('authToken', token);
    },

    /**
     * @returns {string|null} 
     */
    getToken: () => {
        return localStorage.getItem('authToken');
    },


    removeToken: () => {
        localStorage.removeItem('authToken');
    },

    /**
     * @param {Object} user 
     */
    setUser: (user) => {
        localStorage.setItem('user', JSON.stringify(user));
    },

    /**
     * @returns {Object|null} 
     */
    getUser: () => {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    },


    removeUser: () => {
        localStorage.removeItem('user');
    },


    clearAuth: () => {
        localStorage.removeItem('authToken');
        localStorage.removeItem('user');
    }
};


api.interceptors.request.use(
    (config) => {
        const token = tokenManager.getToken();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);


api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        if (error.response && error.response.status === 401) {

            tokenManager.clearAuth();
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);




export const authApi = {
    /**
     * @param {string} username 
     * @param {string} password 
     * @returns {Object} 
     */
    login: async (username, password) => {
        try {
            const response = await api.post('/auth/login', { username, password });
            const data = response.data;


            tokenManager.setToken(data.token);
            tokenManager.setUser({
                username: data.username,
                name: data.name,
                role: data.role
            });

            return data;
        } catch (error) {
            throw error;
        }
    },

    /**
     * @returns {Object} 
     */
    verifyToken: async () => {
        try {
            const response = await api.get('/auth/verify');
            return response.data;
        } catch (error) {
            tokenManager.clearAuth();
            throw error;
        }
    },


    logout: async () => {
        try {
            await api.post('/auth/logout');
        } catch (error) {
            console.warn('Logout API çağrısı başarısız:', error);
        } finally {
            tokenManager.clearAuth();
        }
    },

    /**
     * @returns {boolean} 
     */
    isAuthenticated: () => {
        const token = tokenManager.getToken();
        const user = tokenManager.getUser();
        return !!(token && user);
    },

    /**
     * @returns {Object|null} 
     */
    getCurrentUser: () => {
        return tokenManager.getUser();
    }
};




export const userApi = {
    /**
     * @returns {Array} 
     */
    getUsers: async () => {
        const response = await api.get('/users');
        return response.data;
    },

    /**
     * @param {number} id 
     * @returns {Object} 
     */
    getUser: async (id) => {
        const response = await api.get(`/users/${id}`);
        return response.data;
    },

    /**
     * @param {Object} userData
     * @returns {Object} 
     */
    createUser: async (userData) => {
        const response = await api.post('/users', userData);
        return response.data;
    },

    /**
     * @param {number} id 
     * @param {Object} userData 
     * @returns {Object} 
     */
    updateUser: async (id, userData) => {
        const response = await api.put(`/users/${id}`, userData);
        return response.data;
    },

    /**
     * @param {number} id 
     */
    deleteUser: async (id) => {
        await api.delete(`/users/${id}`);
    }
};




export const employeeApi = {
    /**
     * @returns {Array} 
     */
    getEmployees: async () => {
        const response = await api.get('/employees');
        return response.data;
    },

    /**
     * @param {number} id 
     * @returns {Object} 
     */
    getEmployee: async (id) => {
        const response = await api.get(`/employees/${id}`);
        return response.data;
    },

    /**
     * @param {string} department 
     * @returns {Array} 
     */
    getEmployeesByDepartment: async (department) => {
        const response = await api.get(`/employees/department/${department}`);
        return response.data;
    },

    /**
     * @param {string} status 
     * @returns {Array} 
     */
    getEmployeesByStatus: async (status) => {
        const response = await api.get(`/employees/status/${status}`);
        return response.data;
    },

    /**
     * @param {Object} employeeData 
     * @returns {Object} 
     */
    createEmployee: async (employeeData) => {
        const response = await api.post('/employees', employeeData);
        return response.data;
    },

    /**
     * @param {number} id 
     * @param {Object} employeeData 
     * @returns {Object} 
     */
    updateEmployee: async (id, employeeData) => {
        const response = await api.put(`/employees/${id}`, employeeData);
        return response.data;
    },

    /**
     * @param {number} id 
     */
    deleteEmployee: async (id) => {
        await api.delete(`/employees/${id}`);
    }
};




export const leaveRequestApi = {
    /**
     * @returns {Array} 
     */
    getLeaveRequests: async () => {
        const response = await api.get('/leaverequests');
        return response.data;
    },

    /**
     * @param {number} userId
     * @returns {Array} 
     */
    getUserLeaveRequests: async (userId) => {
        const response = await api.get(`/leaverequests/user/${userId}`);
        return response.data;
    },

    /**
     * @param {string} username
     * @returns {Array} 
     */
    getUserLeaveRequestsByUsername: async (username) => {
        const response = await api.get(`/leaverequests/username/${username}`);
        return response.data;
    },

    /**
     * @param {number} id 
     * @returns {Object}
     */
    getLeaveRequest: async (id) => {
        const response = await api.get(`/leaverequests/${id}`);
        return response.data;
    },

    /**
     * @param {Object} leaveRequestData 
     * @returns {Object} 
     */
    createLeaveRequest: async (leaveRequestData) => {
        const response = await api.post('/leaverequests', leaveRequestData);
        return response.data;
    },

    /**
     * @param {number} id 
     * @param {string} adminComment 
     */
    approveLeaveRequest: async (id, adminComment = '') => {
        await api.put(`/leaverequests/${id}/approve`, adminComment);
    },

    /**
     * @param {number} id 
     * @param {string} adminComment 
     */
    rejectLeaveRequest: async (id, adminComment = '') => {
        await api.put(`/leaverequests/${id}/reject`, adminComment);
    },

    /**
     * @param {number} id 
     */
    deleteLeaveRequest: async (id) => {
        await api.delete(`/leaverequests/${id}`);
    },

    /**
     * @returns {Object} 
     */
    checkExpiredLeaves: async () => {
        const response = await api.put('/leaverequests/check-expired');
        return response.data;
    }
};




export const notificationApi = {
    /**
     * @returns {Array}
     */
    getNotifications: async () => {
        const response = await api.get('/notifications');
        return response.data;
    },

    /**
     * @param {number} notificationId 
     */
    markAsRead: async (notificationId) => {
        const response = await api.put(`/notifications/${notificationId}/read`);
        return response.data;
    },


    markAllAsRead: async () => {
        const response = await api.put('/notifications/mark-all-read');
        return response.data;
    },

    /**
     * @param {number} notificationId 
     */
    deleteNotification: async (notificationId) => {
        const response = await api.delete(`/notifications/${notificationId}`);
        return response.data;
    },

    /**
     * @returns {Object} 
     */
    getUnreadCount: async () => {
        const response = await api.get('/notifications/unread-count');
        return response.data;
    }
};


export default api;
