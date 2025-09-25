import AsyncStorage from '@react-native-async-storage/async-storage';
import ApiService from './api';

class AuthService {
  constructor() {
    this.user = null;
    this.isAuthenticated = false;
  }

  async storeTokens(accessToken, refreshToken) {
    try {
      await AsyncStorage.setItem('accessToken', accessToken);
      await AsyncStorage.setItem('refreshToken', refreshToken);
    } catch (error) {
      console.error('Error storing tokens:', error);
      throw error;
    }
  }

  async getTokens() {
    try {
      const accessToken = await AsyncStorage.getItem('accessToken');
      const refreshToken = await AsyncStorage.getItem('refreshToken');
      return { accessToken, refreshToken };
    } catch (error) {
      console.error('Error getting tokens:', error);
      return { accessToken: null, refreshToken: null };
    }
  }

  async clearTokens() {
    try {
      await AsyncStorage.removeItem('accessToken');
      await AsyncStorage.removeItem('refreshToken');
      this.user = null;
      this.isAuthenticated = false;
    } catch (error) {
      console.error('Error clearing tokens:', error);
    }
  }

  async register(userData) {
    try {
      const response = await ApiService.register(userData);
      
      if (response.success) {
        const { user, accessToken, refreshToken } = response.data;
        await this.storeTokens(accessToken, refreshToken);
        this.user = user;
        this.isAuthenticated = true;
        return { success: true, user };
      }
      
      throw new Error(response.message || 'Registration failed');
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  }

  async login(identifier, password) {
    try {
      const response = await ApiService.login(identifier, password);
      
      if (response.success) {
        const { user, accessToken, refreshToken } = response.data;
        await this.storeTokens(accessToken, refreshToken);
        this.user = user;
        this.isAuthenticated = true;
        return { success: true, user };
      }
      
      throw new Error(response.message || 'Login failed');
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  }

  async logout() {
    try {
      const { refreshToken } = await this.getTokens();
      if (refreshToken) {
        await ApiService.logout(refreshToken);
      }
    } catch (error) {
      console.error('Logout API error:', error);
      // Continue with local logout even if API call fails
    } finally {
      await this.clearTokens();
    }
  }

  async refreshTokens() {
    try {
      const { refreshToken } = await this.getTokens();
      if (!refreshToken) {
        throw new Error('No refresh token available');
      }

      const response = await ApiService.refreshToken(refreshToken);
      
      if (response.success) {
        const { user, accessToken, refreshToken: newRefreshToken } = response.data;
        await this.storeTokens(accessToken, newRefreshToken);
        this.user = user;
        this.isAuthenticated = true;
        return { success: true, user };
      }
      
      throw new Error(response.message || 'Token refresh failed');
    } catch (error) {
      console.error('Token refresh error:', error);
      await this.clearTokens();
      throw error;
    }
  }

  async validateToken() {
    try {
      const { accessToken } = await this.getTokens();
      if (!accessToken) {
        return { valid: false };
      }

      const response = await ApiService.validateToken();
      
      if (response.success) {
        this.user = response.data.user;
        this.isAuthenticated = true;
        return { valid: true, user: response.data.user };
      }
      
      return { valid: false };
    } catch (error) {
      console.error('Token validation error:', error);
      await this.clearTokens();
      return { valid: false };
    }
  }

  async getProfile() {
    try {
      const response = await ApiService.getProfile();
      
      if (response.success) {
        this.user = response.data.user;
        return response.data.user;
      }
      
      throw new Error(response.message || 'Failed to get profile');
    } catch (error) {
      console.error('Get profile error:', error);
      throw error;
    }
  }

  async checkAvailability(username, email) {
    try {
      const response = await ApiService.checkAvailability(username, email);
      return response.data.available;
    } catch (error) {
      console.error('Check availability error:', error);
      throw error;
    }
  }

  getCurrentUser() {
    return this.user;
  }

  isUserAuthenticated() {
    return this.isAuthenticated;
  }
}

export default new AuthService();
