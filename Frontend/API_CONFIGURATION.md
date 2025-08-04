# API Configuration Guide

This document explains how the frontend is configured to communicate with the backend API.

## Configuration Files

### 1. `src/config/api.js`
This is the main configuration file that centralizes all API-related settings:

- **Environment-based URLs**: Different base URLs for development, production, and test environments
- **API Endpoints**: Centralized endpoint definitions for all API routes
- **Helper Functions**: Utility functions for building URLs and managing headers

### 2. `vite.config.js`
Contains the development proxy configuration to handle CORS issues during development.

## Environment Configuration

### Development Environment
- **Base URL**: `/api` (proxied to `http://localhost:5000/api`)
- **Proxy**: Enabled in Vite config for seamless development

### Production Environment
- **Base URL**: Set via `VITE_API_BASE_URL` environment variable
- **Fallback**: `http://localhost:5000/api` if no environment variable is set

### Test Environment
- **Base URL**: `http://localhost:5000/api`

## Available API Endpoints

### Authentication Endpoints
- `POST /users/signup` - User registration
- `POST /users/login` - User login
- `POST /users/check-email` - Check if email exists
- `POST /users/verify-security-answer` - Verify security question
- `POST /users/reset-password` - Reset password
- `GET /users/profile` - Get user profile (authenticated)
- `PUT /users/profile` - Update user profile (authenticated)

### Admin Endpoints
- `GET /users/admin/users` - Get all users (admin only)

## Usage Examples

### Using the Auth Service
```javascript
import { authService } from '../services/authService';

// Login
const loginData = await authService.login(email, password);

// Register
const registerData = await authService.register(userData);

// Get profile (requires token)
const profile = await authService.getProfile(token);
```

### Using the User Service
```javascript
import { userService } from '../services/userService';

// Get all users (admin only)
const users = await userService.getAllUsers(token);
```

### Direct API Calls
```javascript
import { buildApiUrl, API_ENDPOINTS, getAuthHeaders } from '../config/api';

// Custom API call
const response = await fetch(buildApiUrl('/custom-endpoint'), {
  method: 'POST',
  headers: getAuthHeaders(token),
  body: JSON.stringify(data),
});
```

## Environment Variables

To configure the production API URL, create a `.env` file in the Frontend directory:

```env
VITE_API_BASE_URL=https://your-production-api.com/api
```

## Development Setup

1. Start the backend server on port 5000
2. Start the frontend development server
3. API calls will be automatically proxied to the backend

## Benefits

1. **Centralized Configuration**: All API settings in one place
2. **Environment Flexibility**: Easy switching between environments
3. **CORS Handling**: Proxy configuration eliminates CORS issues in development
4. **Type Safety**: Consistent endpoint definitions
5. **Maintainability**: Easy to update API URLs and endpoints 