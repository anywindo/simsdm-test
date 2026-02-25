import axios from 'axios';
import { router } from '@inertiajs/react';

/**
 * Axios instance with interceptors per SIMSDM spec:
 * - Inject CSRF token (Laravel default)
 * - Handle 401 → redirect to login
 * - Standardized response unwrap
 */
const apiClient = axios.create({
    baseURL: '/api',
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
    },
    withCredentials: true,
    withXSRFToken: true,
});

// Response interceptor
apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Session expired or unauthenticated → force redirect to login
            router.visit('/login');
        }
        return Promise.reject(error);
    },
);

export default apiClient;
