import { config } from './core/config.js';
import { AuthGuard } from './modules/auth/authGuard.js';
import { ProtectedLayout } from './components/ProtectedLayout.js';

class Router {
    constructor() {
        this.routes = new Map();
        this.currentRoute = null;
        this.layout = new ProtectedLayout();
        
        window.addEventListener('popstate', () => {
            this.handleRoute();
        });

        document.addEventListener('click', (e) => {
            if (e.target.matches('[data-link]')) {
                e.preventDefault();
                const href = e.target.getAttribute('href');
                if (href && href !== '#') {
                    this.navigate(href);
                }
            }
        });
    }

    addRoute(path, handler, options = {}) {
        this.routes.set(path, {
            handler,
            requiresAuth: options.requiresAuth !== false,
            requiresAdmin: options.requiresAdmin || false,
            layout: options.layout !== false,
            title: options.title || 'Page'
        });
    }

    navigate(path) {
        window.history.pushState({}, '', path);
        this.handleRoute();
    }

    async handleRoute() {
        const path = window.location.pathname;
        let route = this.routes.get(path);

        if (!route) {
            const dynamicRoute = this.findDynamicRoute(path);
            if (dynamicRoute) {
                route = dynamicRoute.route;
            } else {
                this.render404();
                return;
            }
        }

        if (route.requiresAuth && !AuthGuard.canActivate()) {
            this.navigate(config.ROUTES.LOGIN);
            return;
        }

        if (route.requiresAdmin && !AuthGuard.isAdmin()) {
            this.navigate(config.ROUTES.DASHBOARD);
            return;
        }

        if ((path === config.ROUTES.LOGIN || path === config.ROUTES.REGISTER) && AuthGuard.canActivate()) {
            this.navigate(config.ROUTES.DASHBOARD);
            return;
        }

        this.currentRoute = route;
        await this.renderRoute(route, path);
    }

    findDynamicRoute(path) {
        for (const [routePath, route] of this.routes.entries()) {
            if (routePath.includes(':')) {
                const routeParts = routePath.split('/');
                const pathParts = path.split('/');

                if (routeParts.length === pathParts.length) {
                    const params = {};
                    let match = true;

                    for (let i = 0; i < routeParts.length; i++) {
                        if (routeParts[i].startsWith(':')) {
                            params[routeParts[i].substring(1)] = pathParts[i];
                        } else if (routeParts[i] !== pathParts[i]) {
                            match = false;
                            break;
                        }
                    }

                    if (match) {
                        return { route, params };
                    }
                }
            }
        }
        return null;
    }

    async renderRoute(route, path) {
        const app = document.getElementById('app');
        
        try {
            let content;
            
            if (path.includes(':')) {
                const dynamicRoute = this.findDynamicRoute(window.location.pathname);
                content = await route.handler(dynamicRoute.params);
            } else {
                content = await route.handler();
            }

            if (route.layout) {
                const layoutElement = this.layout.render(content, route.title);
                app.innerHTML = '';
                app.appendChild(layoutElement);
            } else {
                app.innerHTML = '';
                app.appendChild(content);
            }

            document.title = `${route.title} - ${config.APP_NAME}`;
        } catch (error) {
            console.error('Route rendering error:', error);
            this.renderError();
        }
    }

    render404() {
        const app = document.getElementById('app');
        app.innerHTML = `
            <div class="container text-center" style="padding-top: 100px;">
                <h1 class="display-1">404</h1>
                <h2>Page Not Found</h2>
                <p class="lead">The page you are looking for does not exist.</p>
                <a href="${config.ROUTES.DASHBOARD}" class="btn btn-primary" data-link>Go to Dashboard</a>
            </div>
        `;
    }

    renderError() {
        const app = document.getElementById('app');
        app.innerHTML = `
            <div class="container text-center" style="padding-top: 100px;">
                <h1 class="display-4">Oops!</h1>
                <h2>Something went wrong</h2>
                <p class="lead">An error occurred while loading this page.</p>
                <a href="${config.ROUTES.DASHBOARD}" class="btn btn-primary" data-link>Go to Dashboard</a>
            </div>
        `;
    }

    init() {
        this.handleRoute();
    }
}

export const router = new Router();