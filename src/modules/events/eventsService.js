import { api } from '../../api.js';
import { ERROR_MESSAGES } from '../../core/constants.js';

export class EventsService {
    async getAll() {
        try {
            return await api.getAll('events');
        } catch (error) {
            throw error;
        }
    }

    async getById(id) {
        try {
            return await api.getById('events', id);
        } catch (error) {
            throw error;
        }
    }

    async create(eventData) {
        try {
            return await api.create('events', eventData);
        } catch (error) {
            throw error;
        }
    }

    async update(id, eventData) {
        try {
            return await api.update('events', id, eventData);
        } catch (error) {
            throw error;
        }
    }

    async delete(id) {
        try {
            return await api.remove('events', id);
        } catch (error) {
            throw error;
        }
    }

    async registerForEvent(eventId) {
        try {
            const event = await this.getById(eventId);
            
            if (event.registered >= event.capacity) {
                throw new Error(ERROR_MESSAGES.EVENT_FULL);
            }

            const updatedEvent = {
                ...event,
                registered: event.registered + 1
            };

            return await this.update(eventId, updatedEvent);
        } catch (error) {
            throw error;
        }
    }

    async unregisterFromEvent(eventId) {
        try {
            const event = await this.getById(eventId);
            
            if (event.registered <= 0) {
                throw new Error('No registrations to remove');
            }

            const updatedEvent = {
                ...event,
                registered: event.registered - 1
            };

            return await this.update(eventId, updatedEvent);
        } catch (error) {
            throw error;
        }
    }
}

export const eventsService = new EventsService();