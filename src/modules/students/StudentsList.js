import { studentsService } from './studentsService.js';
import { router } from '../../router.js';
import { config } from '../../core/config.js';
import { Alert } from '../../components/Alert.js';
import { Loader } from '../../components/Loader.js';
import { AuthGuard } from '../auth/authGuard.js';
import { SUCCESS_MESSAGES } from '../../core/constants.js';
import { helpers } from '../../utils/helpers.js';

export class StudentsList {
    constructor() {
        this.element = null;
        this.students = [];
    }

    async render() {
        const container = document.createElement('div');
        
        const isAdmin = AuthGuard.isAdmin();
        
        container.innerHTML = `
            <div class="page-header">
                <h1 class="page-title">Students List</h1>
                ${isAdmin ? `
                    <button class="btn btn-add" id="add-student-btn">
                        <i class="bi bi-plus-lg me-2"></i>ADD NEW STUDENT
                    </button>
                ` : ''}
            </div>

            <div class="data-table">
                <div class="table-responsive">
                    <table class="table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Enroll Number</th>
                                <th>Date of Admission</th>
                                ${isAdmin ? '<th>Actions</th>' : ''}
                            </tr>
                        </thead>
                        <tbody id="students-tbody">
                            <tr>
                                <td colspan="${isAdmin ? 6 : 5}" class="text-center">Loading...</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        `;

        this.element = container;
        this.attachEventListeners();
        await this.loadStudents();
        
        return container;
    }

    attachEventListeners() {
        if (AuthGuard.isAdmin()) {
            const addBtn = this.element.querySelector('#add-student-btn');
            if (addBtn) {
                addBtn.addEventListener('click', () => {
                    router.navigate(config.ROUTES.STUDENTS_CREATE);
                });
            }
        }
    }

    async loadStudents() {
        try {
            Loader.show();
            this.students = await studentsService.getAll();
            this.renderStudents();
        } catch (error) {
            Alert.error('Failed to load students');
            this.renderEmpty();
        } finally {
            Loader.hide();
        }
    }

    renderStudents() {
        const tbody = this.element.querySelector('#students-tbody');
        const isAdmin = AuthGuard.isAdmin();
        
        if (!this.students || this.students.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="${isAdmin ? 6 : 5}" class="text-center text-muted">No students found</td>
                </tr>
            `;
            return;
        }

        tbody.innerHTML = '';
        
        this.students.forEach(student => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>
                    <div class="d-flex align-items-center">
                        <img src="${student.avatar || helpers.createAvatar(student.name)}" 
                             class="student-avatar me-3" 
                             alt="${student.name}">
                        <span>${student.name}</span>
                    </div>
                </td>
                <td>${student.email}</td>
                <td>${student.phone}</td>
                <td>${student.enrollNumber}</td>
                <td>${student.dateOfAdmission}</td>
                ${isAdmin ? `
                    <td>
                        <div class="action-btns">
                            <button class="btn-action btn-edit" data-id="${student.id}" title="Edit">
                                <i class="bi bi-pencil"></i>
                            </button>
                            <button class="btn-action btn-delete" data-id="${student.id}" title="Delete">
                                <i class="bi bi-trash"></i>
                            </button>
                        </div>
                    </td>
                ` : ''}
            `;
            tbody.appendChild(row);
        });

        if (isAdmin) {
            this.attachRowEventListeners();
        }
    }

    attachRowEventListeners() {
        const editButtons = this.element.querySelectorAll('.btn-edit');
        const deleteButtons = this.element.querySelectorAll('.btn-delete');

        editButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-id');
                router.navigate(`${config.ROUTES.STUDENTS_EDIT}/${id}`);
            });
        });

        deleteButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-id');
                this.handleDelete(id);
            });
        });
    }

    async handleDelete(id) {
        if (!confirm('Are you sure you want to delete this student?')) {
            return;
        }

        try {
            Loader.show();
            await studentsService.delete(id);
            Alert.success(SUCCESS_MESSAGES.DELETE);
            await this.loadStudents();
        } catch (error) {
            Alert.error('Failed to delete student');
        } finally {
            Loader.hide();
        }
    }

    renderEmpty() {
        const tbody = this.element.querySelector('#students-tbody');
        const isAdmin = AuthGuard.isAdmin();
        tbody.innerHTML = `
            <tr>
                <td colspan="${isAdmin ? 6 : 5}" class="text-center text-danger">
                    Failed to load students. Please try again.
                </td>
            </tr>
        `;
    }
}