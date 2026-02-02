import { paymentsService } from './paymentsService.js';
import { paymentValidators } from './paymentValidators.js';
import { studentsService } from '../students/studentsService.js';
import { router } from '../../router.js';
import { config } from '../../core/config.js';
import { Alert } from '../../components/Alert.js';
import { Loader } from '../../components/Loader.js';
import { SUCCESS_MESSAGES } from '../../core/constants.js';
import { helpers } from '../../utils/helpers.js';

export class PaymentForm {
    constructor(paymentId = null) {
        this.element = null;
        this.paymentId = paymentId;
        this.payment = null;
        this.students = [];
        this.isEdit = !!paymentId;
    }

    async render() {
        await this.loadStudents();
        
        if (this.isEdit) {
            await this.loadPayment();
        }

        const container = document.createElement('div');
        
        container.innerHTML = `
            <div class="page-header">
                <h1 class="page-title">${this.isEdit ? 'Edit Payment' : 'Add New Payment'}</h1>
            </div>

            <div class="row">
                <div class="col-md-8">
                    <div class="data-table">
                        <form id="payment-form">
                            <div class="mb-3">
                                <label for="studentId" class="form-label">Select Student *</label>
                                <select class="form-control" id="studentId" required>
                                    <option value="">Select a student</option>
                                    ${this.students.map(student => `
                                        <option value="${student.id}" ${this.payment && this.payment.studentId === student.id ? 'selected' : ''}>
                                            ${student.name} - ${student.enrollNumber}
                                        </option>
                                    `).join('')}
                                </select>
                                <div class="invalid-feedback"></div>
                            </div>

                            <div class="mb-3">
                                <label for="name" class="form-label">Student Name *</label>
                                <input 
                                    type="text" 
                                    class="form-control" 
                                    id="name" 
                                    value="${this.payment ? this.payment.name : ''}"
                                    placeholder="Enter student name"
                                    required
                                >
                                <div class="invalid-feedback"></div>
                            </div>

                            <div class="mb-3">
                                <label for="paymentSchedule" class="form-label">Payment Schedule *</label>
                                <select class="form-control" id="paymentSchedule" required>
                                    <option value="">Select schedule</option>
                                    <option value="First" ${this.payment && this.payment.paymentSchedule === 'First' ? 'selected' : ''}>First</option>
                                    <option value="Second" ${this.payment && this.payment.paymentSchedule === 'Second' ? 'selected' : ''}>Second</option>
                                    <option value="Third" ${this.payment && this.payment.paymentSchedule === 'Third' ? 'selected' : ''}>Third</option>
                                    <option value="Full" ${this.payment && this.payment.paymentSchedule === 'Full' ? 'selected' : ''}>Full</option>
                                </select>
                                <div class="invalid-feedback"></div>
                            </div>

                            <div class="mb-3">
                                <label for="billNumber" class="form-label">Bill Number *</label>
                                <input 
                                    type="text" 
                                    class="form-control" 
                                    id="billNumber" 
                                    value="${this.payment ? this.payment.billNumber : ''}"
                                    placeholder="Enter bill number"
                                    required
                                >
                                <div class="invalid-feedback"></div>
                            </div>

                            <div class="mb-3">
                                <label for="amountPaid" class="form-label">Amount Paid (INR) *</label>
                                <input 
                                    type="number" 
                                    class="form-control" 
                                    id="amountPaid" 
                                    value="${this.payment ? this.payment.amountPaid : ''}"
                                    placeholder="Enter amount paid"
                                    min="0"
                                    step="0.01"
                                    required
                                >
                                <div class="invalid-feedback"></div>
                            </div>

                            <div class="mb-3">
                                <label for="balanceAmount" class="form-label">Balance Amount (INR) *</label>
                                <input 
                                    type="number" 
                                    class="form-control" 
                                    id="balanceAmount" 
                                    value="${this.payment ? this.payment.balanceAmount : ''}"
                                    placeholder="Enter balance amount"
                                    min="0"
                                    step="0.01"
                                    required
                                >
                                <div class="invalid-feedback"></div>
                            </div>

                            <div class="mb-3">
                                <label for="date" class="form-label">Payment Date *</label>
                                <input 
                                    type="date" 
                                    class="form-control" 
                                    id="date" 
                                    value="${this.payment ? this.convertDateToInput(this.payment.date) : helpers.getCurrentDate()}"
                                    required
                                >
                                <div class="invalid-feedback"></div>
                            </div>

                            <div class="d-flex gap-2">
                                <button type="submit" class="btn btn-primary">
                                    ${this.isEdit ? 'Update Payment' : 'Create Payment'}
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

    async loadStudents() {
        try {
            this.students = await studentsService.getAll();
        } catch (error) {
            Alert.error('Failed to load students');
            this.students = [];
        }
    }

    async loadPayment() {
        try {
            Loader.show();
            this.payment = await paymentsService.getById(this.paymentId);
        } catch (error) {
            Alert.error('Failed to load payment data');
            router.navigate(config.ROUTES.PAYMENTS);
        } finally {
            Loader.hide();
        }
    }

    attachEventListeners() {
        const form = this.element.querySelector('#payment-form');
        const cancelBtn = this.element.querySelector('#cancel-btn');
        const studentSelect = this.element.querySelector('#studentId');
        const nameInput = this.element.querySelector('#name');

        form.addEventListener('submit', (e) => this.handleSubmit(e));
        cancelBtn.addEventListener('click', () => {
            router.navigate(config.ROUTES.PAYMENTS);
        });

        studentSelect.addEventListener('change', (e) => {
            const selectedId = parseInt(e.target.value);
            const student = this.students.find(s => s.id === selectedId);
            if (student) {
                nameInput.value = student.name;
            }
        });
    }

    async handleSubmit(e) {
        e.preventDefault();

        const formData = {
            studentId: parseInt(this.element.querySelector('#studentId').value),
            name: this.element.querySelector('#name').value.trim(),
            paymentSchedule: this.element.querySelector('#paymentSchedule').value,
            billNumber: this.element.querySelector('#billNumber').value.trim(),
            amountPaid: parseFloat(this.element.querySelector('#amountPaid').value),
            balanceAmount: parseFloat(this.element.querySelector('#balanceAmount').value),
            date: this.element.querySelector('#date').value
        };

        this.clearValidation();

        const validation = paymentValidators.validatePayment(formData);

        if (!validation.isValid) {
            this.showValidationErrors(validation.errors);
            Alert.error('Please fix the validation errors');
            return;
        }

        const dataToSave = {
            ...formData,
            date: helpers.formatDate(formData.date)
        };

        try {
            Loader.show();
            
            if (this.isEdit) {
                await paymentsService.update(this.paymentId, dataToSave);
                Alert.success(SUCCESS_MESSAGES.UPDATE);
            } else {
                await paymentsService.create(dataToSave);
                Alert.success(SUCCESS_MESSAGES.CREATE);
            }

            setTimeout(() => {
                router.navigate(config.ROUTES.PAYMENTS);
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
                    'Sep': '09', 'Oct': '10', 'Nov': '11', 'Dec': '12'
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