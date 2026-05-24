import { useState, useEffect } from 'react';
import AsyncStorage from '../utils/AsyncStorageSafe';
import { API_BASE_URL, API_ENDPOINTS } from '../config/constants';
import ApiService from '../services/ApiService';

interface User {
  id: string;
  name: string;
  email: string;
  mobile: string;
  role: 'user' | 'coach' | 'seller' | 'delivery' | 'admin';
  status: 'pending' | 'active' | 'inactive' | 'suspended' | 'rejected';
  profileComplete: boolean;
  profileImage?: string;
  trustScore: number;
  level: 'rookie' | 'pro' | 'elite' | 'legend';
  experiencePoints: number;
  walletBalance: number;
  preferences: {
    favoriteGames: string[];
    skillLevel: 'beginner' | 'intermediate' | 'pro';
    age?: number;
    ageGroup: string;
    city: string;
    preferredPlayTime: string[];
    distancePreference: number;
    notificationSettings: {
      push: boolean;
      email: boolean;
      sms: boolean;
      whatsapp: boolean;
    };
    privacySettings: {
      profileVisibility: 'public' | 'friends' | 'private';
      locationSharing: boolean;
      contactSharing: boolean;
    };
  };
  profile?: {
    gender?: string;
    dateOfBirth?: string;
    age?: number;
    city?: string;
    bio?: string;
    experience?: string;
    preferredTime?: string;
    availableDays?: string;
    emergencyContact?: string;
    preferredRadius?: number;
    locationSharing?: boolean;
  };
  location?: {
    type: string;
    coordinates: [number, number];
    address: string;
    city: string;
    state: string;
  };
  verification: {
    email: {
      verified: boolean;
    };
    mobile: {
      verified: boolean;
    };
    aadhaar: {
      verified: boolean;
      verifiedAt?: string; // Changed from Date to string for JSON compatibility
    };
    pan: {
      verified: boolean;
      verifiedAt?: string; // Changed from Date to string for JSON compatibility
    };
    faceMatch: {
      verified: boolean;
      verifiedAt?: string; // Changed from Date to string for JSON compatibility
    };
  };
  social: {
    followers: Array<{
      userId: string;
      followedAt: string; // Changed from Date to string for JSON compatibility
    }>;
    following: Array<{
      userId: string;
      followedAt: string; // Changed from Date to string for JSON compatibility
    }>;
    friendRequests: Array<{
      from: string;
      sentAt: string; // Changed from Date to string for JSON compatibility
      status: 'pending' | 'accepted' | 'rejected';
    }>;
    blockedUsers: string[];
  };
  achievements: Array<{
    achievementId: {
      _id: string;
      name: string;
      description: string;
      icon?: string;
      badgeColor?: string;
      points: number;
      level: 'bronze' | 'silver' | 'gold' | 'platinum' | 'diamond';
      rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
    };
    earnedAt: string; // Changed from Date to string for JSON compatibility
    unlocked: boolean;
  }>;
  playPoints: {
    totalPoints: number;
    availablePoints: number;
    pointsHistory: Array<{
      points: number;
      type: string;
      description: string;
      date: string; // Changed from Date to string for JSON compatibility
    }>;
  };
  subscription: {
    type: string;
    startDate?: string; // Changed from Date to string for JSON compatibility
    endDate?: string; // Changed from Date to string for JSON compatibility
    status: 'active' | 'inactive' | 'expired' | 'cancelled';
    features: string[];
  };
  referral: {
    code: string;
    referredBy?: string;
    totalReferrals: number;
    earnedPoints: number;
  };
  behavior: {
    noShowRate: number;
    cancellationRate: number;
    responseTime: number;
    reliabilityScore: number;
  };
  roleData?: any; // Role-specific data
}

const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        setLoading(true);

        // Get token from AsyncStorage
        const storedToken = await AsyncStorage.getItem('userToken');
        const storedUser = await AsyncStorage.getItem('user');

        if (storedToken && storedUser) {
          setToken(storedToken);
          setUser(JSON.parse(storedUser));

          // Note: ApiService handles auth headers via interceptors
        }
      } catch (error) {
        console.error('Auth check failed:', error);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      setLoading(true);

      const response = await ApiService.auth.login(email, password);

      if (response.data.success) {
        const { token, user } = response.data;

        // Store token and user in AsyncStorage
        await AsyncStorage.setItem('userToken', token);
        await AsyncStorage.setItem('user', JSON.stringify(user));

        // Token is handled by ApiService interceptor

        setUser(user);
        setToken(token);

        return response.data;
      } else {
        throw new Error(response.data.message || 'Login failed');
      }
    } catch (error: any) {
      console.error('Login failed:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const register = async (name: string, email: string, password: string, mobile: string, role: string = 'user', additionalData?: any) => {
    try {
      setLoading(true);

      const registerData: any = { name, email, password, mobile, role };

      // Add additionalData as a nested object if provided
      if (additionalData) {
        registerData.additionalData = additionalData;
      }

      console.log('Sending registration data:', registerData);
      const response = await ApiService.auth.register(registerData);

      if (response.data.success) {
        const { token, user } = response.data;

        // Store token and user in AsyncStorage
        await AsyncStorage.setItem('userToken', token);
        await AsyncStorage.setItem('user', JSON.stringify(user));
        await AsyncStorage.setItem('userType', user.role || 'user');

        // Token is handled by ApiService interceptor

        setUser(user);
        setToken(token);

        return response.data;
      } else {
        throw new Error(response.data.message || 'Registration failed');
      }
    } catch (error: any) {
      console.error('Registration failed:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      setLoading(true);

      // Clear all auth data from AsyncStorage
      await AsyncStorage.removeItem('userToken');
      await AsyncStorage.removeItem('user');
      await AsyncStorage.removeItem('userType');

      // AuthService handles token removal via interceptors

      setUser(null);
      setToken(null);
    } catch (error) {
      console.error('Logout failed:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const refreshUser = async () => {
    try {
      // Read token directly from AsyncStorage - don't rely on state which may not be set yet
      const storedToken = await AsyncStorage.getItem('userToken');
      if (!storedToken) return;

      const response = await ApiService.auth.me();

      if (response.data.success) {
        const freshUser = response.data.user;
        await AsyncStorage.setItem('user', JSON.stringify(freshUser));
        setUser(freshUser);
      }
    } catch (error) {
      console.error('Failed to refresh user:', error);
      // If token is invalid, logout user
      if ((error as any).response?.status === 401) {
        await logout();
      }
    }
  };

  return {
    user,
    loading,
    token,
    login,
    register,
    logout,
    refreshUser,
  };
};

export default useAuth;