import { Sidebar } from './Sidebar.js';
import { Navbar } from './Navbar.js';

export class ProtectedLayout {
    constructor() {
        this.sidebar = new Sidebar();
        this.navbar = new Navbar();
    }

    render(content, pageTitle = 'Dashboard') {
        const layout = document.createElement('div');
        layout.className = 'app-layout';

        const sidebarElement = this.sidebar.render();
        const navbarElement = this.navbar.render(pageTitle);

        const mainContent = document.createElement('main');
        mainContent.className = 'main-content';
        
        const contentArea = document.createElement('div');
        contentArea.className = 'content-area';
        contentArea.appendChild(content);

        mainContent.appendChild(navbarElement);
        mainContent.appendChild(contentArea);

        layout.appendChild(sidebarElement);
        layout.appendChild(mainContent);

        return layout;
    }

    updateContent(content, pageTitle = 'Dashboard') {
        const contentArea = document.querySelector('.content-area');
        const navbarTitle = document.querySelector('.app-title');
        
        if (contentArea) {
            contentArea.innerHTML = '';
            contentArea.appendChild(content);
        }
        
        if (navbarTitle && pageTitle) {
            navbarTitle.textContent = pageTitle;
        }

        this.sidebar.highlightActiveLink();
    }
}