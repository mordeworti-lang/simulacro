import { store } from '../../store.js';
import { config } from '../../core/config.js';

export class AuthGuard {
    static canActivate() {
        return store.isAuthenticated();
    }

    static isAdmin() {
        return store.isAdmin();
    }

    static isVisitor() {
        return store.isVisitor();
    }

    static getRedirectPath() {
        return config.ROUTES.LOGIN;
    }

    static requireAuth(callback) {
        if (this.canActivate()) {
            return callback();
        }
        return null;
    }

    static requireAdmin(callback) {
        if (this.canActivate() && this.isAdmin()) {
            return callback();
        }
        return null;
    }

    static checkPermission(action) {
        if (!this.canActivate()) {
            return false;
        }

        if (this.isAdmin()) {
            return true;
        }

        if (this.isVisitor()) {
            const readOnlyActions = ['view', 'list', 'read'];
            return readOnlyActions.includes(action);
        }

        return false;
    }
}