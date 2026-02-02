import { eventsService } from './eventsService.js';
import { eventValidators } from './eventValidators.js';
import { router } from '../../router.js';
import { config } from '../../core/config.js';
import { Alert } from '../../components/Alert.js';
import { Loader } from '../../components/Loader.js';
import { SUCCESS_MESSAGES } from '../../core/constants.js';
import { helpers } from '../../utils/helpers.js';

export class EventForm {
    constructor(eventId = null) {
        this.element = null;
        this.eventId = eventId;
        this.event = null;
        this.isEdit = !!eventId;
    }

    async render() {
        if (this.isEdit) {
            await this.loadEvent();
        }

        const container = document.createElement('div');
        
        container.innerHTML = `
            <div class="page-header">
                <h1 class="page-title">${this.isEdit ? 'Edit Event' : 'Add New Event'}</h1>
            </div>

            <div class="row">
                <div class="col-md-8">
                    <div class="data-table">
                        <form id="event-form">
                            <div class="mb-3">
                                <label for="name" class="form-label">Event Name *</label>
                                <input 
                                    type="text" 
                                    class="form-control" 
                                    id="name" 
                                    value="${this.event ? this.event.name : ''}"
                                    placeholder="Enter event name"
                                    required
                                >
                                <div class="invalid-feedback"></div>
                            </div>

                            <div class="mb-3">
                                <label for="description" class="form-label">Description *</label>
                                <textarea 
                                    class="form-control" 
                                    id="description" 
                                    rows="4"
                                    placeholder="Enter event description"
                                    required
                                >${this.event ? this.event.description : ''}</textarea>
                                <div class="invalid-feedback"></div>
                            </div>

                            <div class="mb-3">
                                <label for="date" class="form-label">Event Date *</label>
                                <input 
                                    type="date" 
                                    class="form-control" 
                                    id="date" 
                                    value="${this.event ? this.convertDateToInput(this.event.date) : helpers.getCurrentDate()}"
                                    required
                                >
                                <div class="invalid-feedback"></div>
                            </div>

                            <div class="mb-3">
                                <label for="location" class="form-label">Location *</label>
                                <input 
                                    type="text" 
                                    class="form-control" 
                                    id="location" 
                                    value="${this.event ? this.event.location : ''}"
                                    placeholder="Enter event location"
                                    required
                                >
                                <div class="invalid-feedback"></div>
                            </div>

                            <div class="mb-3">
                                <label for="capacity" class="form-label">Capacity *</label>
                                <input 
                                    type="number" 
                                    class="form-control" 
                                    id="capacity" 
                                    value="${this.event ? this.event.capacity : ''}"
                                    placeholder="Enter maximum capacity"
                                    min="1"
                                    required
                                >
                                <div class="invalid-feedback"></div>
                            </div>

                            ${this.isEdit ? `
                                <div class="mb-3">
                                    <label for="registered" class="form-label">Registered Count</label>
                                    <input 
                                        type="number" 
                                        class="form-control" 
                                        id="registered" 
                                        value="${this.event.registered}"
                                        min="0"
                                    >
                                    <small class="text-muted">Current registrations for this event</small>
                                </div>
                            ` : ''}

                            <div class="d-flex gap-2">
                                <button type="submit" class="btn btn-primary">
                                    ${this.isEdit ? 'Update Event' : 'Create Event'}
                                </button>
                                <button type="button" class="btn btn-secondary" id="cancel-btn">
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        `;

        this.element = container;
        this.attachEventListeners();
        
        return container;
    }

    async loadEvent() {
        try {
            Loader.show();
            this.event = await eventsService.getById(this.eventId);
        } catch (error) {
            Alert.error('Failed to load event data');
            router.navigate(config.ROUTES.EVENTS);
        } finally {
            Loader.hide();
        }
    }

    attachEventListeners() {
        const form = this.element.querySelector('#event-form');
        const cancelBtn = this.element.querySelector('#cancel-btn');

        form.addEventListener('submit', (e) => this.handleSubmit(e));
        cancelBtn.addEventListener('click', () => {
            router.navigate(config.ROUTES.EVENTS);
        });
    }

    async handleSubmit(e) {
        e.preventDefault();

        const formData = {
            name: this.element.querySelector('#name').value.trim(),
            description: this.element.querySelector('#description').value.trim(),
            date: this.element.querySelector('#date').value,
            location: this.element.querySelector('#location').value.trim(),
            capacity: parseInt(this.element.querySelector('#capacity').value)
        };

        this.clearValidation();

        const validation = eventValidators.validateEvent(formData);

        if (!validation.isValid) {
            this.showValidationErrors(validation.errors);
            Alert.error('Please fix the validation errors');
            return;
        }

        let dataToSave = {
            ...formData,
            date: helpers.formatDate(formData.date)
        };

        if (this.isEdit) {
            const registeredInput = this.element.querySelector('#registered');
            dataToSave.registered = parseInt(registeredInput.value);
            
            if (dataToSave.registered > dataToSave.capacity) {
                Alert.error('Registered count cannot exceed capacity');
                return;
            }
        } else {
            dataToSave.registered = 0;
        }

        try {
            Loader.show();
            
            if (this.isEdit) {
                await eventsService.update(this.eventId, dataToSave);
                Alert.success(SUCCESS_MESSAGES.UPDATE);
            } else {
                await eventsService.create(dataToSave);
                Alert.success(SUCCESS_MESSAGES.CREATE);
            }

            setTimeout(() => {
                router.navigate(config.ROUTES.EVENTS);
            }, 1000);
        } catch (error) {
            Alert.error('Operation failed. Please try again.');
        } finally {
            Loader.hide();
        }
    }

    showValidationErrors(errors) {
        Object.keys(errors).forEach(field => {
            const input = this.element.querySelector(`#${field}`);
            if (input) {
                const feedback = input.nextElementSibling;
                input.classList.add('is-invalid');
                if (feedback) {
                    feedback.textContent = errors[field];
                }
            }
        });
    }

    clearValidation() {
        const inputs = this.element.querySelectorAll('.form-control');
        inputs.forEach(input => {
            input.classList.remove('is-invalid');
        });
    }

    convertDateToInput(dateString) {
        if (!dateString) return helpers.getCurrentDate();
        
        try {
            const parts = dateString.split('-');
            if (parts.length === 3) {
                const day = parts[0].trim().padStart(2, '0');
                const months = {
                    'Jan': '01', 'Feb': '02', 'Mar': '03', 'Apr': '04',
                    'May': '05', 'Jun': '06', 'Jul': '07', 'Aug': '08',
                    'Sep': '09', 'Oct': '10', 'Nov': '11', 'Dec': '12',
                    'January': '01', 'February': '02', 'March': '03', 'April': '04',
                    'June': '06', 'July': '07', 'August': '08', 'September': '09',
                    'October': '10', 'November': '11', 'December': '12'
                };
                const monthName = parts[1].trim().replace(',', '');
                const month = months[monthName] || '01';
                const year = parts[2].trim();
                return `${year}-${month}-${day}`;
            }
        } catch (error) {
            console.error('Date conversion error:', error);
        }
        
        return helpers.getCurrentDate();
    }
}