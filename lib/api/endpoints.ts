const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

export const API_ENDPOINTS = {
    // Authentication
    AUTH: {
        REGISTER: `${API_BASE}/auth/register`,
        LOGIN: `${API_BASE}/auth/login`,
        LOGOUT: `${API_BASE}/auth/logout`,
        REFRESH: `${API_BASE}/auth/refresh`,
        ME: `${API_BASE}/auth/me`,
    },

    // Users
    USERS: {
        PROFILE: `${API_BASE}/users/profile`,
        UPDATE_PROFILE: `${API_BASE}/users/profile`,
    },

    // Listings
    LISTINGS: {
        CREATE: `${API_BASE}/listings`,
        SEARCH: `${API_BASE}/listings/search`,
        FEATURED: `${API_BASE}/listings/featured`,
        MY_LISTINGS: `${API_BASE}/listings/my-listings`,
        BY_ID: (id: string) => `${API_BASE}/listings/${id}`,
        UPDATE: (id: string) => `${API_BASE}/listings/${id}`,
        DELETE: (id: string) => `${API_BASE}/listings/${id}`,
    },

    // Promotions
    PROMOTIONS: {
        CREATE_REQUEST: `${API_BASE}/promotions/request`,
        MY_REQUESTS: `${API_BASE}/promotions/my-requests`,
        PENDING: `${API_BASE}/promotions/pending`,
        APPROVE: (id: string) => `${API_BASE}/promotions/${id}/approve`,
        REJECT: (id: string) => `${API_BASE}/promotions/${id}/reject`,
    },

    // Admin
    ADMIN: {
        STATS: `${API_BASE}/admin/stats`,
        AUDIT_LOG: `${API_BASE}/admin/audit-log`,
        USERS: `${API_BASE}/admin/users`,
        USER_DISABLE: (id: string) => `${API_BASE}/admin/users/${id}/disable`,
        USER_ENABLE: (id: string) => `${API_BASE}/admin/users/${id}/enable`,
        USER_SUSPEND: (id: string) => `${API_BASE}/admin/users/${id}/disable`,
        LISTING_DISABLE: (id: string) => `${API_BASE}/admin/listings/${id}/disable`,
        PROMOTIONS_PENDING: `${API_BASE}/promotions/pending`,
        PROMOTION_APPROVE: (id: string) => `${API_BASE}/promotions/${id}/approve`,
        PROMOTION_REJECT: (id: string) => `${API_BASE}/promotions/${id}/reject`,
    },
};
