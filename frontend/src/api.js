import axios from 'axios';
import { authService } from './modules/auth/services/authService';

const apiClient = axios.create({
    baseURL: 'http://localhost:8080/api',
    headers: {
        'Content-Type': 'application/json'
    }
});

// Interceptor para añadir el token a cada petición
apiClient.interceptors.request.use(
    (config) => {
        const token = authService.getToken();
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Interceptor para manejar errores de autorización
apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response) {
            if (error.response.status === 401 || error.response.status === 403) {
                // Token expirado o sin autorización
                authService.clearSession();
                window.location.href = '/login';
            }
        }
        return Promise.reject(error);
    }
);

export default apiClient;