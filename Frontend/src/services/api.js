const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

// Helper function to handle API requests
const apiRequest = async (endpoint, options = {}) => {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
        headers: {
            'Content-Type': 'application/json',
            ...options.headers,
        },
        ...options,
    };

    // Add auth token if available
    const token = localStorage.getItem('authToken');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    try {
        const response = await fetch(url, config);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error('API request failed:', error);
        throw error;
    }
};

// Authentication API
export const authAPI = {
    login: (credentials) =>
        apiRequest('/auth/login', {
            method: 'POST',
            body: JSON.stringify(credentials),
        }),

    signup: (userData) =>
        apiRequest('/auth/signup', {
            method: 'POST',
            body: JSON.stringify(userData),
        }),

    logout: () =>
        apiRequest('/auth/logout', { method: 'POST' }),

    refreshToken: () =>
        apiRequest('/auth/refresh', { method: 'POST' }),
};

// Posts API
export const postsAPI = {
    getPosts: (params = {}) =>
        apiRequest(`/posts?${new URLSearchParams(params)}`),

    createPost: (postData) =>
        apiRequest('/posts', {
            method: 'POST',
            body: JSON.stringify(postData),
        }),

    updatePost: (id, postData) =>
        apiRequest(`/posts/${id}`, {
            method: 'PUT',
            body: JSON.stringify(postData),
        }),

    deletePost: (id) =>
        apiRequest(`/posts/${id}`, { method: 'DELETE' }),
};

// Events API
export const eventsAPI = {
    getEvents: (params = {}) =>
        apiRequest(`/events?${new URLSearchParams(params)}`),

    createEvent: (eventData) =>
        apiRequest('/events', {
            method: 'POST',
            body: JSON.stringify(eventData),
        }),

    updateEvent: (id, eventData) =>
        apiRequest(`/events/${id}`, {
            method: 'PUT',
            body: JSON.stringify(eventData),
        }),

    deleteEvent: (id) =>
        apiRequest(`/events/${id}`, { method: 'DELETE' }),

    registerForEvent: (eventId) =>
        apiRequest(`/events/${eventId}/register`, { method: 'POST' }),
};

// Alumni/Users API
export const usersAPI = {
    getProfile: () =>
        apiRequest('/users/profile'),

    updateProfile: (profileData) =>
        apiRequest('/users/profile', {
            method: 'PUT',
            body: JSON.stringify(profileData),
        }),

    searchAlumni: (searchParams) =>
        apiRequest(`/users/search?${new URLSearchParams(searchParams)}`),

    sendConnectionRequest: (userId, message) =>
        apiRequest('/users/connect', {
            method: 'POST',
            body: JSON.stringify({ userId, message }),
        }),

    getConnections: () =>
        apiRequest('/users/connections'),
};

// Donations/Funding API
export const donationsAPI = {
    getCampaigns: () =>
        apiRequest('/donations/campaigns'),

    createDonation: (donationData) =>
        apiRequest('/donations', {
            method: 'POST',
            body: JSON.stringify(donationData),
        }),

    getDonationHistory: () =>
        apiRequest('/donations/history'),

    createCampaign: (campaignData) =>
        apiRequest('/donations/campaigns', {
            method: 'POST',
            body: JSON.stringify(campaignData),
        }),
};

// Admin API
export const adminAPI = {
    getStats: () =>
        apiRequest('/admin/stats'),

    getUsers: (params = {}) =>
        apiRequest(`/admin/users?${new URLSearchParams(params)}`),

    approveUser: (userId) =>
        apiRequest(`/admin/users/${userId}/approve`, { method: 'POST' }),

    rejectUser: (userId) =>
        apiRequest(`/admin/users/${userId}/reject`, { method: 'POST' }),

    moderateContent: (contentId, action) =>
        apiRequest(`/admin/moderate/${contentId}`, {
            method: 'POST',
            body: JSON.stringify({ action }),
        }),
};

export default {
    authAPI,
    postsAPI,
    eventsAPI,
    usersAPI,
    donationsAPI,
    adminAPI,
};