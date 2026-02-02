export class Navbar {
    constructor() {
        this.element = null;
    }

    render(title = 'Dashboard') {
        const navbar = document.createElement('nav');
        navbar.className = 'top-navbar';
        navbar.innerHTML = `
            <div class="app-title">${title}</div>
            <div class="d-flex align-items-center gap-3">
                <div class="input-group" style="max-width: 300px;">
                    <input type="text" class="form-control form-control-sm" placeholder="Search..." id="navbar-search">
                    <button class="btn btn-outline-secondary btn-sm" type="button">
                        <i class="bi bi-search"></i>
                    </button>
                </div>
                <button class="btn btn-link text-dark" id="notifications-btn">
                    <i class="bi bi-bell" style="font-size: 20px;"></i>
                </button>
            </div>
        `;

        this.element = navbar;
        return navbar;
    }
}