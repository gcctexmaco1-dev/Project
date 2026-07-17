import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';

export type UserRole = 'employee' | 'agent';

export interface User {
  sys_id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (user: User, token: string) => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
  register: (user: Omit<User, 'sys_id' | 'avatar'>, password: string) => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true,
  login: async (user, token) => {
    await SecureStore.setItemAsync('auth_token', token);
    await SecureStore.setItemAsync('auth_user', JSON.stringify(user));
    set({ user, token, isAuthenticated: true });
  },
  logout: async () => {
    await SecureStore.deleteItemAsync('auth_token');
    await SecureStore.deleteItemAsync('auth_user');
    set({ user: null, token: null, isAuthenticated: false });
  },
  checkAuth: async () => {
    try {
      const token = await SecureStore.getItemAsync('auth_token');
      const userStr = await SecureStore.getItemAsync('auth_user');
      if (token && userStr) {
        set({ user: JSON.parse(userStr), token, isAuthenticated: true, isLoading: false });
      } else {
        set({ isLoading: false });
      }
    } catch (e) {
      set({ isLoading: false });
    }
  },
  register: async (userData, password) => {
    // Simulate registration API call
    // In a real app, this would send userData and password to backend
    // For demo, we generate a mock user and token
    const newUser: User = {
      sys_id: `user-${Date.now()}`,
      name: userData.name || userData.email.split('@')[0],
      email: userData.email,
      role: userData.role,
      avatar: undefined,
    };
    const mockToken = `mock-jwt-token-${Date.now()}`;

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Store the new user and token
    await SecureStore.setItemAsync('auth_token', mockToken);
    await SecureStore.setItemAsync('auth_user', JSON.stringify(newUser));
    set({ user: newUser, token: mockToken, isAuthenticated: true, isLoading: false });
  },
}));