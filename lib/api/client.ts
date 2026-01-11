import axios, { AxiosInstance, AxiosError } from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';
export const BASE_URL = API_URL.replace(/\/api$/, '');

export const getMediaUrl = (url: string | undefined | null) => {
    if (!url) return '/images/placeholder-appliance.jpg';
    if (url.startsWith('http')) return url;
    return `${BASE_URL}${url.startsWith('/') ? '' : '/'}${url}`;
};

class ApiClient {
    private client: AxiosInstance;

    constructor() {
        this.client = axios.create({
            baseURL: API_URL,
            timeout: 30000,
            headers: {
                'Content-Type': 'application/json',
            },
            withCredentials: true, // Important for cookies
        });

        // Request interceptor - add auth token
        this.client.interceptors.request.use(
            (config) => {
                const token = this.getAccessToken();
                if (token) {
                    config.headers.Authorization = `Bearer ${token}`;
                }
                return config;
            },
            (error) => Promise.reject(error)
        );

        // Response interceptor - handle 401 and refresh token
        this.client.interceptors.response.use(
            (response) => response,
            async (error: AxiosError) => {
                const originalRequest: any = error.config;

                // If error is 401 and we haven't retried yet
                if (error.response?.status === 401 && !originalRequest._retry) {
                    originalRequest._retry = true;

                    try {
                        // Try to refresh the token
                        const response = await axios.post(
                            `${API_URL}/auth/refresh`,
                            {},
                            { withCredentials: true }
                        );

                        const { accessToken } = response.data.data;
                        this.setAccessToken(accessToken);

                        // Retry original request with new token
                        originalRequest.headers.Authorization = `Bearer ${accessToken}`;
                        return this.client(originalRequest);
                    } catch (refreshError) {
                        // Refresh failed, logout user
                        this.clearTokens();
                        if (typeof window !== 'undefined') {
                            window.location.href = '/auth/login';
                        }
                        return Promise.reject(refreshError);
                    }
                }

                return Promise.reject(error);
            }
        );
    }

    private getAccessToken(): string | null {
        if (typeof window === 'undefined') return null;
        return localStorage.getItem('accessToken');
    }

    private setAccessToken(token: string): void {
        if (typeof window === 'undefined') return;
        localStorage.setItem('accessToken', token);
    }

    private clearTokens(): void {
        if (typeof window === 'undefined') return;
        localStorage.removeItem('accessToken');
    }

    // Public methods
    get<T = any>(url: string, config?: any) {
        return this.client.get<T>(url, config);
    }

    post<T = any>(url: string, data?: any, config?: any) {
        return this.client.post<T>(url, data, config);
    }

    put<T = any>(url: string, data?: any, config?: any) {
        return this.client.put<T>(url, data, config);
    }

    delete<T = any>(url: string, config?: any) {
        return this.client.delete<T>(url, config);
    }

    patch<T = any>(url: string, data?: any, config?: any) {
        return this.client.patch<T>(url, data, config);
    }
}

export const apiClient = new ApiClient();
