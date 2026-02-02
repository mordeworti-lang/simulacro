import { router } from './router.js';
import { config } from './core/config.js';
import { Login } from './modules/auth/Login.js';
import { Register } from './modules/auth/Register.js';
import { Dashboard } from './modules/dashboard/Dashboard.js';
import { StudentsList } from './modules/students/StudentsList.js';
import { StudentForm } from './modules/students/StudentForm.js';
import { PaymentsList } from './modules/payments/PaymentsList.js';
import { PaymentForm } from './modules/payments/PaymentForm.js';
import { EventsList } from './modules/events/EventsList.js';
import { EventForm } from './modules/events/EventForm.js';

async function initializeApp() {
    router.addRoute(config.ROUTES.LOGIN, async () => {
        const login = new Login();
        return await login.render();
    }, {
        requiresAuth: false,
        layout: false,
        title: 'Sign In'
    });

    router.addRoute(config.ROUTES.REGISTER, async () => {
        const register = new Register();
        return await register.render();
    }, {
        requiresAuth: false,
        layout: false,
        title: 'Register'
    });

    router.addRoute(config.ROUTES.DASHBOARD, async () => {
        const dashboard = new Dashboard();
        return await dashboard.render();
    }, {
        requiresAuth: true,
        layout: true,
        title: 'Dashboard'
    });

    router.addRoute(config.ROUTES.STUDENTS, async () => {
        const studentsList = new StudentsList();
        return await studentsList.render();
    }, {
        requiresAuth: true,
        layout: true,
        title: 'Students'
    });

    router.addRoute(config.ROUTES.STUDENTS_CREATE, async () => {
        const studentForm = new StudentForm();
        return await studentForm.render();
    }, {
        requiresAuth: true,
        requiresAdmin: true,
        layout: true,
        title: 'Add Student'
    });

    router.addRoute(`${config.ROUTES.STUDENTS_EDIT}/:id`, async (params) => {
        const studentForm = new StudentForm(params.id);
        return await studentForm.render();
    }, {
        requiresAuth: true,
        requiresAdmin: true,
        layout: true,
        title: 'Edit Student'
    });

    router.addRoute(config.ROUTES.PAYMENTS, async () => {
        const paymentsList = new PaymentsList();
        return await paymentsList.render();
    }, {
        requiresAuth: true,
        layout: true,
        title: 'Payments'
    });

    router.addRoute(config.ROUTES.PAYMENTS_CREATE, async () => {
        const paymentForm = new PaymentForm();
        return await paymentForm.render();
    }, {
        requiresAuth: true,
        requiresAdmin: true,
        layout: true,
        title: 'Add Payment'
    });

    router.addRoute(`${config.ROUTES.PAYMENTS_EDIT}/:id`, async (params) => {
        const paymentForm = new PaymentForm(params.id);
        return await paymentForm.render();
    }, {
        requiresAuth: true,
        requiresAdmin: true,
        layout: true,
        title: 'Edit Payment'
    });

    router.addRoute(config.ROUTES.EVENTS, async () => {
        const eventsList = new EventsList();
        return await eventsList.render();
    }, {
        requiresAuth: true,
        layout: true,
        title: 'Course Events'
    });

    router.addRoute(config.ROUTES.EVENTS_CREATE, async () => {
        const eventForm = new EventForm();
        return await eventForm.render();
    }, {
        requiresAuth: true,
        requiresAdmin: true,
        layout: true,
        title: 'Add Event'
    });

    router.addRoute(`${config.ROUTES.EVENTS_EDIT}/:id`, async (params) => {
        const eventForm = new EventForm(params.id);
        return await eventForm.render();
    }, {
        requiresAuth: true,
        requiresAdmin: true,
        layout: true,
        title: 'Edit Event'
    });

    router.init();
}

document.addEventListener('DOMContentLoaded', initializeApp);