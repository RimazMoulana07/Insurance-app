import axios from 'axios';
import { getToken } from '../lib/keycloak';

const api = axios.create({
    baseURL: 'http://localhost:8081/api', // Spring Boot API
});

// Add a request interceptor to include the Bearer token
api.interceptors.request.use(
    (config) => {
        const token = getToken();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Add a response interceptor for global error handling
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            console.error('Unauthorized access - potential token expiration');
        }
        return Promise.reject(error);
    }
);

export default api;
