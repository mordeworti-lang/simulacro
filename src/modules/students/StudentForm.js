import { studentsService } from './studentsService.js';
import { studentValidators } from './studentValidators.js';
import { router } from '../../router.js';
import { config } from '../../core/config.js';
import { Alert } from '../../components/Alert.js';
import { Loader } from '../../components/Loader.js';
import { SUCCESS_MESSAGES } from '../../core/constants.js';
import { helpers } from '../../utils/helpers.js';

export class StudentForm {
    constructor(studentId = null) {
        this.element = null;
        this.studentId = studentId;
        this.student = null;
        this.isEdit = !!studentId;
    }

    async render() {
        if (this.isEdit) {
            await this.loadStudent();
        }

        const container = document.createElement('div');
        
        container.innerHTML = `
            <div class="page-header">
                <h1 class="page-title">${this.isEdit ? 'Edit Student' : 'Add New Student'}</h1>
            </div>

            <div class="row">
                <div class="col-md-8">
                    <div class="data-table">
                        <form id="student-form">
                            <div class="mb-3">
                                <label for="name" class="form-label">Full Name *</label>
                                <input 
                                    type="text" 
                                    class="form-control" 
                                    id="name" 
                                    value="${this.student ? this.student.name : ''}"
                                    placeholder="Enter student name"
                                    required
                                >
                                <div class="invalid-feedback"></div>
                            </div>

                            <div class="mb-3">
                                <label for="email" class="form-label">Email *</label>
                                <input 
                                    type="email" 
                                    class="form-control" 
                                    id="email" 
                                    value="${this.student ? this.student.email : ''}"
                                    placeholder="Enter email address"
                                    required
                                >
                                <div class="invalid-feedback"></div>
                            </div>

                            <div class="mb-3">
                                <label for="phone" class="form-label">Phone Number *</label>
                                <input 
                                    type="text" 
                                    class="form-control" 
                                    id="phone" 
                                    value="${this.student ? this.student.phone : ''}"
                                    placeholder="Enter phone number"
                                    required
                                >
                                <div class="invalid-feedback"></div>
                            </div>

                            <div class="mb-3">
                                <label for="enrollNumber" class="form-label">Enrollment Number *</label>
                                <input 
                                    type="text" 
                                    class="form-control" 
                                    id="enrollNumber" 
                                    value="${this.student ? this.student.enrollNumber : ''}"
                                    placeholder="Enter enrollment number"
                                    required
                                >
                                <div class="invalid-feedback"></div>
                            </div>

                            <div class="mb-3">
                                <label for="dateOfAdmission" class="form-label">Date of Admission *</label>
                                <input 
                                    type="date" 
                                    class="form-control" 
                                    id="dateOfAdmission" 
                                    value="${this.student ? this.convertDateToInput(this.student.dateOfAdmission) : helpers.getCurrentDate()}"
                                    required
                                >
                                <div class="invalid-feedback"></div>
                            </div>

                            <div class="d-flex gap-2">
                                <button type="submit" class="btn btn-primary">
                                    ${this.isEdit ? 'Update Student' : 'Create Student'}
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

    async loadStudent() {
        try {
            Loader.show();
            this.student = await studentsService.getById(this.studentId);
        } catch (error) {
            Alert.error('Failed to load student data');
            router.navigate(config.ROUTES.STUDENTS);
        } finally {
            Loader.hide();
        }
    }

    attachEventListeners() {
        const form = this.element.querySelector('#student-form');
        const cancelBtn = this.element.querySelector('#cancel-btn');

        form.addEventListener('submit', (e) => this.handleSubmit(e));
        cancelBtn.addEventListener('click', () => {
            router.navigate(config.ROUTES.STUDENTS);
        });
    }

    async handleSubmit(e) {
        e.preventDefault();

        const formData = {
            name: this.element.querySelector('#name').value.trim(),
            email: this.element.querySelector('#email').value.trim(),
            phone: this.element.querySelector('#phone').value.trim(),
            enrollNumber: this.element.querySelector('#enrollNumber').value.trim(),
            dateOfAdmission: this.element.querySelector('#dateOfAdmission').value
        };

        this.clearValidation();

        const validation = studentValidators.validateStudent(formData);

        if (!validation.isValid) {
            this.showValidationErrors(validation.errors);
            Alert.error('Please fix the validation errors');
            return;
        }

        const dataToSave = {
            ...formData,
            dateOfAdmission: helpers.formatDate(formData.dateOfAdmission),
            avatar: this.student ? this.student.avatar : helpers.createAvatar(formData.name)
        };

        try {
            Loader.show();
            
            if (this.isEdit) {
                await studentsService.update(this.studentId, dataToSave);
                Alert.success(SUCCESS_MESSAGES.UPDATE);
            } else {
                await studentsService.create(dataToSave);
                Alert.success(SUCCESS_MESSAGES.CREATE);
            }

            setTimeout(() => {
                router.navigate(config.ROUTES.STUDENTS);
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