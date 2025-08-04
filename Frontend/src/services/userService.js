import { buildApiUrl, API_ENDPOINTS, getAuthHeaders } from '../config/api.js';

export const userService = {
  // Get all users (admin only)
  async getAllUsers(token) {
    try {
      const response = await fetch(buildApiUrl(API_ENDPOINTS.ADMIN.USERS), {
        method: 'GET',
        headers: getAuthHeaders(token),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to get users');
      }
      
      return data;
    } catch (error) {
      throw error;
    }
  },

  // Get user by ID (admin only)
  async getUserById(token, userId) {
    try {
      const response = await fetch(buildApiUrl(`/users/${userId}`), {
        method: 'GET',
        headers: getAuthHeaders(token),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to get user');
      }
      
      return data;
    } catch (error) {
      throw error;
    }
  },

  // Update user by ID (admin only)
  async updateUserById(token, userId, userData) {
    try {
      const response = await fetch(buildApiUrl(`/users/${userId}`), {
        method: 'PUT',
        headers: getAuthHeaders(token),
        body: JSON.stringify(userData),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to update user');
      }
      
      return data;
    } catch (error) {
      throw error;
    }
  },

  // Delete user by ID (admin only)
  async deleteUserById(token, userId) {
    try {
      const response = await fetch(buildApiUrl(`/users/${userId}`), {
        method: 'DELETE',
        headers: getAuthHeaders(token),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to delete user');
      }
      
      return data;
    } catch (error) {
      throw error;
    }
  },
}; 