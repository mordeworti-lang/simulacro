import { authService } from './authService.js';
import { router } from '../../router.js';
import { config } from '../../core/config.js';
import { Alert } from '../../components/Alert.js';
import { Loader } from '../../components/Loader.js';
import { validators } from '../../utils/validators.js';
import { SUCCESS_MESSAGES } from '../../core/constants.js';

export class Register {
    constructor() {
        this.element = null;
    }

    render() {
        const container = document.createElement('div');
        container.className = 'login-container';
        
        container.innerHTML = `
            <div class="login-card">
                <h1 class="login-title">CRUD OPERATIONS</h1>
                <h2 class="login-title">REGISTER</h2>
                <p class="login-subtitle">Create a new account</p>
                
                <form id="register-form">
                    <div class="mb-3">
                        <label for="name" class="form-label">Full Name</label>
                        <input 
                            type="text" 
                            class="form-control" 
                            id="name" 
                            placeholder="Enter your full name"
                            required
                        >
                        <div class="invalid-feedback"></div>
                    </div>

                    <div class="mb-3">
                        <label for="email" class="form-label">Email</label>
                        <input 
                            type="email" 
                            class="form-control" 
                            id="email" 
                            placeholder="Enter your email"
                            required
                        >
                        <div class="invalid-feedback"></div>
                    </div>
                    
                    <div class="mb-3">
                        <label for="password" class="form-label">Password</label>
                        <input 
                            type="password" 
                            class="form-control" 
                            id="password" 
                            placeholder="Enter your password"
                            required
                        >
                        <div class="invalid-feedback"></div>
                    </div>

                    <div class="mb-3">
                        <label for="role" class="form-label">Role</label>
                        <select class="form-control" id="role" required>
                            <option value="visitor">Visitor</option>
                            <option value="admin">Admin</option>
                        </select>
                        <div class="invalid-feedback"></div>
                    </div>
                    
                    <button type="submit" class="btn btn-login">REGISTER</button>
                    
                    <div class="text-center mt-3">
                        <a href="${config.ROUTES.LOGIN}" class="text-warning" data-link>
                            Already have an account? Sign In
                        </a>
                    </div>
                </form>
            </div>
        `;

        this.element = container;
        this.attachEventListeners();
        
        return container;
    }

    attachEventListeners() {
        const form = this.element.querySelector('#register-form');
        form.addEventListener('submit', (e) => this.handleSubmit(e));
    }

    async handleSubmit(e) {
        e.preventDefault();
        
        const nameInput = this.element.querySelector('#name');
        const emailInput = this.element.querySelector('#email');
        const passwordInput = this.element.querySelector('#password');
        const roleInput = this.element.querySelector('#role');
        
        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();
        const role = roleInput.value;

        this.clearValidation();

        const validation = validators.validateForm({
            name: {
                value: name,
                rules: [
                    (val) => validators.isRequired(val),
                    (val) => validators.minLength(val, 3)
                ]
            },
            email: {
                value: email,
                rules: [
                    (val) => validators.isRequired(val),
                    (val) => validators.isEmail(val)
                ]
            },
            password: {
                value: password,
                rules: [
                    (val) => validators.isRequired(val),
                    (val) => validators.minLength(val, 6)
                ]
            },
            role: {
                value: role,
                rules: [
                    (val) => validators.isRequired(val)
                ]
            }
        });

        if (!validation.isValid) {
            this.showValidationErrors(validation.errors);
            return;
        }

        try {
            Loader.show();
            const result = await authService.register({
                name,
                email,
                password,
                role
            });
            
            if (result.success) {
                Alert.success(SUCCESS_MESSAGES.REGISTER);
                setTimeout(() => {
                    router.navigate(config.ROUTES.LOGIN);
                }, 1000);
            }
        } catch (error) {
            Alert.error(error.message);
        } finally {
            Loader.hide();
        }
    }

    showValidationErrors(errors) {
        Object.keys(errors).forEach(field => {
            const input = this.element.querySelector(`#${field}`);
            const feedback = input.nextElementSibling;
            
            input.classList.add('is-invalid');
            feedback.textContent = errors[field];
        });
    }

    clearValidation() {
        const inputs = this.element.querySelectorAll('.form-control');
        inputs.forEach(input => {
            input.classList.remove('is-invalid');
        });
    }
}