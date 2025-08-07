import {
  buildApiUrl,
  API_ENDPOINTS,
  DEFAULT_HEADERS,
  getAuthHeaders,
} from "../config/api.js";

export const authService = {
  // Check if email exists and get security question
  async checkEmail(email) {
    try {
      const response = await fetch(
        buildApiUrl(API_ENDPOINTS.AUTH.CHECK_EMAIL),
        {
          method: "POST",
          headers: DEFAULT_HEADERS,
          body: JSON.stringify({ email }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      return data;
    } catch (error) {
      throw error;
    }
  },

  // Verify security question answer
  async verifySecurityAnswer(email, answer) {
    try {
      const response = await fetch(
        buildApiUrl(API_ENDPOINTS.AUTH.VERIFY_SECURITY_ANSWER),
        {
          method: "POST",
          headers: DEFAULT_HEADERS,
          body: JSON.stringify({ email, answer }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      return data;
    } catch (error) {
      throw error;
    }
  },

  // Reset password
  async resetPassword(email, newPassword, resetToken) {
    try {
      const response = await fetch(
        buildApiUrl(API_ENDPOINTS.AUTH.RESET_PASSWORD),
        {
          method: "POST",
          headers: DEFAULT_HEADERS,
          body: JSON.stringify({ email, newPassword, resetToken }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      return data;
    } catch (error) {
      throw error;
    }
  },

  // Login
  async login(emailOrPhone, password) {
    try {
      const response = await fetch(buildApiUrl(API_ENDPOINTS.AUTH.LOGIN), {
        method: "POST",
        headers: DEFAULT_HEADERS,
        body: JSON.stringify({ emailOrPhone, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      return data;
    } catch (error) {
      throw error;
    }
  },

  // Register
  async register(userData) {
    try {
      const response = await fetch(buildApiUrl(API_ENDPOINTS.AUTH.SIGNUP), {
        method: "POST",
        headers: DEFAULT_HEADERS,
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed");
      }

      return data;
    } catch (error) {
      throw error;
    }
  },

  // Get user profile (requires authentication)
  async getProfile(token) {
    try {
      const response = await fetch(buildApiUrl(API_ENDPOINTS.AUTH.PROFILE), {
        method: "GET",
        headers: getAuthHeaders(token),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to get profile");
      }

      return data;
    } catch (error) {
      throw error;
    }
  },

  // Update user profile (requires authentication)
  async updateProfile(token, profileData) {
    try {
      const response = await fetch(
        buildApiUrl(API_ENDPOINTS.AUTH.UPDATE_PROFILE),
        {
          method: "PUT",
          headers: getAuthHeaders(token),
          body: JSON.stringify(profileData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update profile");
      }

      return data;
    } catch (error) {
      throw error;
    }
  },
};
