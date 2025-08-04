// API Configuration
const API_CONFIG = {
  // Development environment - use proxy for better CORS handling
  development: {
    baseURL: '/api', // This will be proxied to http://localhost:5000/api
  },
  // Production environment
  production: {
    baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  },
  // Test environment
  test: {
    baseURL: 'http://localhost:5000/api',
  }
};

// Get current environment
const currentEnv = import.meta.env.MODE || 'development';

// Export the base URL for the current environment
export const API_BASE_URL = API_CONFIG[currentEnv]?.baseURL || API_CONFIG.development.baseURL;

// API endpoints
export const API_ENDPOINTS = {
  // Auth endpoints
  AUTH: {
    SIGNUP: '/users/signup',
    LOGIN: '/users/login',
    CHECK_EMAIL: '/users/check-email',
    VERIFY_SECURITY_ANSWER: '/users/verify-security-answer',
    RESET_PASSWORD: '/users/reset-password',
    PROFILE: '/users/profile',
    UPDATE_PROFILE: '/users/profile',
  },
  // Admin endpoints
  ADMIN: {
    USERS: '/users/admin/users',
  }
};

// Helper function to build full API URLs
export const buildApiUrl = (endpoint) => {
  return `${API_BASE_URL}${endpoint}`;
};

// Default headers for API requests
export const DEFAULT_HEADERS = {
  'Content-Type': 'application/json',
};

// Helper function to get auth headers
export const getAuthHeaders = (token) => {
  return {
    ...DEFAULT_HEADERS,
    'Authorization': `Bearer ${token}`,
  };
}; 