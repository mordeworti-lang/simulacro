import { authService } from './authService.js';
import { router } from '../../router.js';
import { config } from '../../core/config.js';
import { Alert } from '../../components/Alert.js';
import { Loader } from '../../components/Loader.js';
import { validators } from '../../utils/validators.js';
import { SUCCESS_MESSAGES } from '../../core/constants.js';

export class Login {
    constructor() {
        this.element = null;
    }

    render() {
        const container = document.createElement('div');
        container.className = 'login-container';
        
        container.innerHTML = `
            <div class="login-card">
                <h1 class="login-title">CRUD OPERATIONS</h1>
                <h2 class="login-title">SIGN IN</h2>
                <p class="login-subtitle">Enter your credentials to access your account</p>
                
                <form id="login-form">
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
                    
                    <button type="submit" class="btn btn-login">SIGN IN</button>
                    
                    <div class="text-center mt-3">
                        <a href="${config.ROUTES.REGISTER}" class="text-warning" data-link>
                            Don't have an account? Register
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
        const form = this.element.querySelector('#login-form');
        form.addEventListener('submit', (e) => this.handleSubmit(e));
    }

    async handleSubmit(e) {
        e.preventDefault();
        
        const emailInput = this.element.querySelector('#email');
        const passwordInput = this.element.querySelector('#password');
        
        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        this.clearValidation();

        const validation = validators.validateForm({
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
            }
        });

        if (!validation.isValid) {
            this.showValidationErrors(validation.errors);
            return;
        }

        try {
            Loader.show();
            const result = await authService.login(email, password);
            
            if (result.success) {
                Alert.success(SUCCESS_MESSAGES.LOGIN);
                setTimeout(() => {
                    router.navigate(config.ROUTES.DASHBOARD);
                }, 500);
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