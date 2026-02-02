import { config } from './core/config.js';
import { ERROR_MESSAGES, HTTP_STATUS } from './core/constants.js';

class API {
    constructor(baseURL) {
        this.baseURL = baseURL;
    }

    async request(endpoint, options = {}) {
        const url = `${this.baseURL}${endpoint}`;
        const defaultOptions = {
            headers: {
                'Content-Type': 'application/json'
            }
        };

        const finalOptions = {
            ...defaultOptions,
            ...options,
            headers: {
                ...defaultOptions.headers,
                ...options.headers
            }
        };

        try {
            const response = await fetch(url, finalOptions);
            
            if (!response.ok) {
                if (response.status === HTTP_STATUS.NOT_FOUND) {
                    throw new Error(ERROR_MESSAGES.NOT_FOUND);
                }
                if (response.status === HTTP_STATUS.UNAUTHORIZED) {
                    throw new Error(ERROR_MESSAGES.UNAUTHORIZED);
                }
                throw new Error(`HTTP Error: ${response.status}`);
            }

            const contentType = response.headers.get('content-type');
            if (contentType && contentType.includes('application/json')) {
                return await response.json();
            }
            
            return response;
        } catch (error) {
            if (error.message.includes('Failed to fetch')) {
                throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
            }
            throw error;
        }
    }

    async get(endpoint, params = {}) {
        const queryString = new URLSearchParams(params).toString();
        const url = queryString ? `${endpoint}?${queryString}` : endpoint;
        
        return this.request(url, {
            method: 'GET'
        });
    }

    async post(endpoint, data) {
        return this.request(endpoint, {
            method: 'POST',
            body: JSON.stringify(data)
        });
    }

    async put(endpoint, data) {
        return this.request(endpoint, {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    }

    async patch(endpoint, data) {
        return this.request(endpoint, {
            method: 'PATCH',
            body: JSON.stringify(data)
        });
    }

    async delete(endpoint) {
        return this.request(endpoint, {
            method: 'DELETE'
        });
    }

    getAll(resource, params = {}) {
        return this.get(`/${resource}`, params);
    }

    getById(resource, id) {
        return this.get(`/${resource}/${id}`);
    }

    create(resource, data) {
        return this.post(`/${resource}`, data);
    }

    update(resource, id, data) {
        return this.put(`/${resource}/${id}`, data);
    }

    partialUpdate(resource, id, data) {
        return this.patch(`/${resource}/${id}`, data);
    }

    remove(resource, id) {
        return this.delete(`/${resource}/${id}`);
    }
}

export const api = new API(config.API_BASE_URL);