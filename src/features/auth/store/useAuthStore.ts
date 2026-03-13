import { create } from 'zustand';
import type { User, LoginDTO, RegisterDTO } from '../types';

interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (data: LoginDTO) => Promise<void>;
    register: (data: RegisterDTO) => Promise<void>;
    logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    token: localStorage.getItem('tcg_auth_token'),
    isAuthenticated: !!localStorage.getItem('tcg_auth_token'),
    isLoading: false,

    login: async (data: LoginDTO) => {
        set({ isLoading: true });
        try {
            // Simulate API Call
            await new Promise(resolve => setTimeout(resolve, 800));
            const mockToken = 'mock-jwt-token-123';
            const mockUser = { id: '1', email: data.email, username: data.email.split('@')[0] };

            localStorage.setItem('tcg_auth_token', mockToken);
            set({ user: mockUser, token: mockToken, isAuthenticated: true });
        } finally {
            set({ isLoading: false });
        }
    },

    register: async (data: RegisterDTO) => {
        set({ isLoading: true });
        try {
            // Simulate API Call
            await new Promise(resolve => setTimeout(resolve, 800));
            const mockToken = 'mock-jwt-token-456';
            const mockUser = { id: '2', email: data.email, username: data.username };

            localStorage.setItem('tcg_auth_token', mockToken);
            set({ user: mockUser, token: mockToken, isAuthenticated: true });
        } finally {
            set({ isLoading: false });
        }
    },

    logout: () => {
        localStorage.removeItem('tcg_auth_token');
        set({ user: null, token: null, isAuthenticated: false });
    },
}));
