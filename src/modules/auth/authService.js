import { api } from '../../api.js';
import { store } from '../../store.js';
import { ERROR_MESSAGES } from '../../core/constants.js';

export class AuthService {
    async login(email, password) {
        try {
            const users = await api.getAll('users', { email, password });
            
            if (users && users.length > 0) {
                const user = users[0];
                store.setUser(user);
                return { success: true, user };
            }
            
            throw new Error(ERROR_MESSAGES.LOGIN_FAILED);
        } catch (error) {
            throw error;
        }
    }

    async register(userData) {
        try {
            const existingUsers = await api.getAll('users', { email: userData.email });
            
            if (existingUsers && existingUsers.length > 0) {
                throw new Error('Email already registered');
            }

            const newUser = {
                ...userData,
                role: userData.role || 'visitor',
                avatar: `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70) + 1}`
            };

            const createdUser = await api.create('users', newUser);
            return { success: true, user: createdUser };
        } catch (error) {
            throw error;
        }
    }

    logout() {
        store.logout();
        return { success: true };
    }

    isAuthenticated() {
        return store.isAuthenticated();
    }

    getCurrentUser() {
        return store.getUser();
    }

    isAdmin() {
        return store.isAdmin();
    }

    isVisitor() {
        return store.isVisitor();
    }
}

export const authService = new AuthService();