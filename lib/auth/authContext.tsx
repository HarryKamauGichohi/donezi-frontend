'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { apiClient } from '../api/client';
import { API_ENDPOINTS } from '../api/endpoints';

interface User {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    role: 'RENTER' | 'LISTER' | 'ADMIN';
    phone?: string;
    avatarUrl?: string;
    isVerified: boolean;
}

interface AuthContextType {
    user: User | null;
    loading: boolean;
    login: (email: string, password: string) => Promise<void>;
    register: (data: RegisterData) => Promise<void>;
    logout: () => Promise<void>;
    refreshUser: () => Promise<void>;
}

interface RegisterData {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phone?: string;
    role?: 'RENTER' | 'LISTER';
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    // On mount, check if user is logged in
    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = async () => {
        try {
            const token = localStorage.getItem('accessToken');
            if (!token) {
                setLoading(false);
                return;
            }

            const response = await apiClient.get(API_ENDPOINTS.AUTH.ME);
            if (response.data.success) {
                setUser(response.data.data);
            }
        } catch (error) {
            console.error('Auth check failed:', error);
            localStorage.removeItem('accessToken');
        } finally {
            setLoading(false);
        }
    };

    const login = async (email: string, password: string) => {
        const response = await apiClient.post(API_ENDPOINTS.AUTH.LOGIN, {
            email,
            password,
        });

        if (response.data.success) {
            const { user, accessToken } = response.data.data;
            localStorage.setItem('accessToken', accessToken);
            setUser(user);
        } else {
            throw new Error(response.data.error?.message || 'Login failed');
        }
    };

    const register = async (data: RegisterData) => {
        const response = await apiClient.post(API_ENDPOINTS.AUTH.REGISTER, data);

        if (response.data.success) {
            const { user, accessToken } = response.data.data;
            localStorage.setItem('accessToken', accessToken);
            setUser(user);
        } else {
            throw new Error(response.data.error?.message || 'Registration failed');
        }
    };

    const logout = async () => {
        try {
            await apiClient.post(API_ENDPOINTS.AUTH.LOGOUT);
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            localStorage.removeItem('accessToken');
            setUser(null);
        }
    };

    const refreshUser = async () => {
        try {
            const response = await apiClient.get(API_ENDPOINTS.AUTH.ME);
            if (response.data.success) {
                setUser(response.data.data);
            }
        } catch (error) {
            console.error('Refresh user failed:', error);
        }
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout, refreshUser }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
