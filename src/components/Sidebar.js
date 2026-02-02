import { store } from '../store.js';
import { router } from '../router.js';
import { config } from '../core/config.js';

export class Sidebar {
    constructor() {
        this.element = null;
        this.currentPath = window.location.pathname;
    }

    render() {
        const user = store.getUser();
        const isAdmin = store.isAdmin();

        const sidebar = document.createElement('aside');
        sidebar.className = 'sidebar';
        
        sidebar.innerHTML = `
            <div class="user-profile">
                <img src="${user.avatar || 'https://i.pravatar.cc/150?img=12'}" alt="User Avatar" class="user-avatar">
                <div class="user-name">${user.name}</div>
                <div class="user-role">${user.role.charAt(0).toUpperCase() + user.role.slice(1)}</div>
            </div>

            <ul class="nav-menu">
                <li class="nav-item">
                    <a href="${config.ROUTES.DASHBOARD}" class="nav-link" data-link>
                        <i class="bi bi-house-door"></i>
                        <span>Home</span>
                    </a>
                </li>
                <li class="nav-item">
                    <a href="${config.ROUTES.EVENTS}" class="nav-link" data-link>
                        <i class="bi bi-bookmark"></i>
                        <span>Course</span>
                    </a>
                </li>
                <li class="nav-item">
                    <a href="${config.ROUTES.STUDENTS}" class="nav-link" data-link>
                        <i class="bi bi-mortarboard"></i>
                        <span>Students</span>
                    </a>
                </li>
                <li class="nav-item">
                    <a href="${config.ROUTES.PAYMENTS}" class="nav-link" data-link>
                        <i class="bi bi-credit-card"></i>
                        <span>Payment</span>
                    </a>
                </li>
                <li class="nav-item">
                    <a href="#" class="nav-link" data-link>
                        <i class="bi bi-file-text"></i>
                        <span>Report</span>
                    </a>
                </li>
                <li class="nav-item">
                    <a href="#" class="nav-link" data-link>
                        <i class="bi bi-gear"></i>
                        <span>Settings</span>
                    </a>
                </li>
            </ul>

            <button class="logout-btn" id="logout-btn">
                <i class="bi bi-box-arrow-right"></i>
                <span>Logout</span>
            </button>
        `;

        this.element = sidebar;
        this.attachEventListeners();
        this.highlightActiveLink();
        
        return sidebar;
    }

    attachEventListeners() {
        const logoutBtn = this.element.querySelector('#logout-btn');
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            this.handleLogout();
        });

        const navLinks = this.element.querySelectorAll('.nav-link[data-link]');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (href && href !== '#') {
                    this.highlightActiveLink();
                }
            });
        });
    }

    highlightActiveLink() {
        setTimeout(() => {
            const currentPath = window.location.pathname;
            const navLinks = this.element.querySelectorAll('.nav-link');
            
            navLinks.forEach(link => {
                link.classList.remove('active');
                const href = link.getAttribute('href');
                
                if (href === currentPath) {
                    link.classList.add('active');
                } else if (currentPath.startsWith(href) && href !== '#' && href !== '/') {
                    link.classList.add('active');
                }
            });
        }, 0);
    }

    handleLogout() {
        store.logout();
        router.navigate(config.ROUTES.LOGIN);
    }
}