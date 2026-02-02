import { storage } from './utils/storage.js';
import { config } from './core/config.js';

class Store {
    constructor() {
        this.listeners = [];
        this.session = this.loadSession();
    }

    loadSession() {
        const session = storage.get(config.SESSION_KEY);
        return session || {
            isAuthenticated: false,
            user: null,
            token: null
        };
    }

    saveSession(session) {
        this.session = session;
        storage.set(config.SESSION_KEY, session);
        this.notifyListeners();
    }

    setUser(user) {
        this.session = {
            isAuthenticated: true,
            user: user,
            token: user.id
        };
        this.saveSession(this.session);
    }

    getUser() {
        return this.session.user;
    }

    isAuthenticated() {
        return this.session.isAuthenticated && this.session.user !== null;
    }

    isAdmin() {
        return this.isAuthenticated() && this.session.user.role === 'admin';
    }

    isVisitor() {
        return this.isAuthenticated() && this.session.user.role === 'visitor';
    }

    getRole() {
        return this.session.user ? this.session.user.role : null;
    }

    logout() {
        this.session = {
            isAuthenticated: false,
            user: null,
            token: null
        };
        storage.remove(config.SESSION_KEY);
        this.notifyListeners();
    }

    subscribe(listener) {
        this.listeners.push(listener);
        return () => {
            this.listeners = this.listeners.filter(l => l !== listener);
        };
    }

    notifyListeners() {
        this.listeners.forEach(listener => listener(this.session));
    }

    getSession() {
        return this.session;
    }
}

export const store = new Store();