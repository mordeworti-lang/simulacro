export class Loader {
    static show() {
        const existingLoader = document.getElementById('app-loader');
        if (existingLoader) {
            return;
        }

        const loader = document.createElement('div');
        loader.id = 'app-loader';
        loader.className = 'loader';
        loader.innerHTML = `
            <div class="spinner-border spinner-border-custom" role="status">
                <span class="visually-hidden">Loading...</span>
            </div>
        `;

        document.body.appendChild(loader);
    }

    static hide() {
        const loader = document.getElementById('app-loader');
        if (loader) {
            loader.remove();
        }
    }
}