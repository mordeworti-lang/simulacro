export const helpers = {
    formatCurrency(amount) {
        return `INR ${amount.toLocaleString('en-IN')}`;
    },

    formatDate(dateString) {
        if (!dateString) return '';
        
        const date = new Date(dateString);
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        
        const day = String(date.getDate()).padStart(2, '0');
        const month = months[date.getMonth()];
        const year = date.getFullYear();
        
        return `${day}-${month}, ${year}`;
    },

    getCurrentDate() {
        return new Date().toISOString().split('T')[0];
    },

    generateId() {
        return Date.now() + Math.random().toString(36).substr(2, 9);
    },

    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    sanitizeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    },

    createAvatar(name) {
        if (!name) return 'https://i.pravatar.cc/150?img=1';
        const hash = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
        const imageId = (hash % 70) + 1;
        return `https://i.pravatar.cc/150?img=${imageId}`;
    },

    truncate(text, length) {
        if (text.length <= length) return text;
        return text.substring(0, length) + '...';
    },

    isEmpty(obj) {
        return Object.keys(obj).length === 0;
    },

    cloneDeep(obj) {
        return JSON.parse(JSON.stringify(obj));
    }
};