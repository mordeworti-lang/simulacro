import { eventsService } from './eventsService.js';
import { router } from '../../router.js';
import { config } from '../../core/config.js';
import { Alert } from '../../components/Alert.js';
import { Loader } from '../../components/Loader.js';
import { AuthGuard } from '../auth/authGuard.js';
import { SUCCESS_MESSAGES } from '../../core/constants.js';

export class EventsList {
    constructor() {
        this.element = null;
        this.events = [];
    }

    async render() {
        const container = document.createElement('div');
        
        const isAdmin = AuthGuard.isAdmin();
        const isVisitor = AuthGuard.isVisitor();
        
        container.innerHTML = `
            <div class="page-header">
                <h1 class="page-title">Course Events</h1>
                ${isAdmin ? `
                    <button class="btn btn-add" id="add-event-btn">
                        <i class="bi bi-plus-lg me-2"></i>ADD NEW EVENT
                    </button>
                ` : ''}
            </div>

            <div class="row g-4" id="events-container">
                <div class="col-12 text-center">
                    <p>Loading events...</p>
                </div>
            </div>
        `;

        this.element = container;
        this.attachEventListeners();
        await this.loadEvents();
        
        return container;
    }

    attachEventListeners() {
        if (AuthGuard.isAdmin()) {
            const addBtn = this.element.querySelector('#add-event-btn');
            if (addBtn) {
                addBtn.addEventListener('click', () => {
                    router.navigate(config.ROUTES.EVENTS_CREATE);
                });
            }
        }
    }

    async loadEvents() {
        try {
            Loader.show();
            this.events = await eventsService.getAll();
            this.renderEvents();
        } catch (error) {
            Alert.error('Failed to load events');
            this.renderEmpty();
        } finally {
            Loader.hide();
        }
    }

    renderEvents() {
        const container = this.element.querySelector('#events-container');
        const isAdmin = AuthGuard.isAdmin();
        const isVisitor = AuthGuard.isVisitor();
        
        if (!this.events || this.events.length === 0) {
            container.innerHTML = `
                <div class="col-12">
                    <div class="alert alert-info">No events found</div>
                </div>
            `;
            return;
        }

        container.innerHTML = '';
        
        this.events.forEach(event => {
            const col = document.createElement('div');
            col.className = 'col-md-6 col-lg-4';
            
            const availableSeats = event.capacity - event.registered;
            const progress = (event.registered / event.capacity) * 100;
            
            col.innerHTML = `
                <div class="dashboard-card">
                    <div class="d-flex justify-content-between align-items-start mb-3">
                        <h5 class="mb-0">${event.name}</h5>
                        ${isAdmin ? `
                            <div class="dropdown">
                                <button class="btn btn-sm btn-link text-dark" type="button" data-bs-toggle="dropdown">
                                    <i class="bi bi-three-dots-vertical"></i>
                                </button>
                                <ul class="dropdown-menu">
                                    <li><a class="dropdown-item edit-event-btn" href="#" data-id="${event.id}">
                                        <i class="bi bi-pencil me-2"></i>Edit
                                    </a></li>
                                    <li><a class="dropdown-item delete-event-btn text-danger" href="#" data-id="${event.id}">
                                        <i class="bi bi-trash me-2"></i>Delete
                                    </a></li>
                                </ul>
                            </div>
                        ` : ''}
                    </div>
                    
                    <p class="text-muted mb-3">${event.description}</p>
                    
                    <div class="mb-3">
                        <div class="d-flex justify-content-between text-sm mb-2">
                            <span><i class="bi bi-calendar me-2"></i>${event.date}</span>
                            <span><i class="bi bi-geo-alt me-2"></i>${event.location}</span>
                        </div>
                    </div>
                    
                    <div class="mb-3">
                        <div class="d-flex justify-content-between mb-2">
                            <small>Registered: ${event.registered}/${event.capacity}</small>
                            <small>${availableSeats} seats left</small>
                        </div>
                        <div class="progress" style="height: 8px;">
                            <div class="progress-bar ${progress >= 90 ? 'bg-danger' : progress >= 70 ? 'bg-warning' : 'bg-success'}" 
                                 role="progressbar" 
                                 style="width: ${progress}%"
                                 aria-valuenow="${progress}" 
                                 aria-valuemin="0" 
                                 aria-valuemax="100">
                            </div>
                        </div>
                    </div>
                    
                    ${isVisitor && availableSeats > 0 ? `
                        <button class="btn btn-primary w-100 register-btn" data-id="${event.id}">
                            Register Now
                        </button>
                    ` : isVisitor && availableSeats === 0 ? `
                        <button class="btn btn-secondary w-100" disabled>
                            Event Full
                        </button>
                    ` : ''}
                </div>
            `;
            
            container.appendChild(col);
        });

        this.attachCardEventListeners();
    }

    attachCardEventListeners() {
        const isAdmin = AuthGuard.isAdmin();
        const isVisitor = AuthGuard.isVisitor();

        if (isAdmin) {
            const editButtons = this.element.querySelectorAll('.edit-event-btn');
            const deleteButtons = this.element.querySelectorAll('.delete-event-btn');

            editButtons.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    const id = btn.getAttribute('data-id');
                    router.navigate(`${config.ROUTES.EVENTS_EDIT}/${id}`);
                });
            });

            deleteButtons.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    const id = btn.getAttribute('data-id');
                    this.handleDelete(id);
                });
            });
        }

        if (isVisitor) {
            const registerButtons = this.element.querySelectorAll('.register-btn');
            
            registerButtons.forEach(btn => {
                btn.addEventListener('click', () => {
                    const id = btn.getAttribute('data-id');
                    this.handleRegister(id);
                });
            });
        }
    }

    async handleRegister(eventId) {
        try {
            Loader.show();
            await eventsService.registerForEvent(parseInt(eventId));
            Alert.success(SUCCESS_MESSAGES.EVENT_REGISTER);
            await this.loadEvents();
        } catch (error) {
            Alert.error(error.message);
        } finally {
            Loader.hide();
        }
    }

    async handleDelete(id) {
        if (!confirm('Are you sure you want to delete this event?')) {
            return;
        }

        try {
            Loader.show();
            await eventsService.delete(id);
            Alert.success(SUCCESS_MESSAGES.DELETE);
            await this.loadEvents();
        } catch (error) {
            Alert.error('Failed to delete event');
        } finally {
            Loader.hide();
        }
    }

    renderEmpty() {
        const container = this.element.querySelector('#events-container');
        container.innerHTML = `
            <div class="col-12">
                <div class="alert alert-danger">
                    Failed to load events. Please try again.
                </div>
            </div>
        `;
    }
}