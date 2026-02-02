import { api } from '../../api.js';
import { Loader } from '../../components/Loader.js';
import { Alert } from '../../components/Alert.js';
import { helpers } from '../../utils/helpers.js';

export class Dashboard {
    constructor() {
        this.element = null;
        this.stats = {
            students: 0,
            courses: 0,
            payments: 0,
            users: 0,
            totalRevenue: 0
        };
    }

    async render() {
        const container = document.createElement('div');
        
        container.innerHTML = `
            <div class="page-header">
                <h1 class="page-title">Dashboard</h1>
            </div>

            <div class="row g-4" id="dashboard-stats">
                <div class="col-md-3">
                    <div class="dashboard-card">
                        <div class="card-icon" style="background: rgba(33, 150, 243, 0.1); color: #2196F3;">
                            <i class="bi bi-mortarboard"></i>
                        </div>
                        <div class="card-value" id="students-count">0</div>
                        <div class="card-label">Students</div>
                    </div>
                </div>

                <div class="col-md-3">
                    <div class="dashboard-card">
                        <div class="card-icon" style="background: rgba(233, 30, 99, 0.1); color: #E91E63;">
                            <i class="bi bi-bookmark"></i>
                        </div>
                        <div class="card-value" id="courses-count">0</div>
                        <div class="card-label">Course</div>
                    </div>
                </div>

                <div class="col-md-3">
                    <div class="dashboard-card">
                        <div class="card-icon" style="background: rgba(255, 193, 7, 0.1); color: #FFC107;">
                            <i class="bi bi-credit-card"></i>
                        </div>
                        <div class="card-value" id="payments-value">INR 0</div>
                        <div class="card-label">Payments</div>
                    </div>
                </div>

                <div class="col-md-3">
                    <div class="dashboard-card" style="background: #FFC107;">
                        <div class="card-icon" style="background: rgba(0, 0, 0, 0.1); color: #000;">
                            <i class="bi bi-people"></i>
                        </div>
                        <div class="card-value" style="color: #000;" id="users-count">0</div>
                        <div class="card-label" style="color: #000;">Users</div>
                    </div>
                </div>
            </div>

            <div class="row g-4 mt-4">
                <div class="col-md-6">
                    <div class="dashboard-card">
                        <h5 class="mb-3">Recent Students</h5>
                        <div id="recent-students"></div>
                    </div>
                </div>

                <div class="col-md-6">
                    <div class="dashboard-card">
                        <h5 class="mb-3">Recent Payments</h5>
                        <div id="recent-payments"></div>
                    </div>
                </div>
            </div>
        `;

        this.element = container;
        await this.loadData();
        
        return container;
    }

    async loadData() {
        try {
            Loader.show();
            
            const [students, events, payments, users] = await Promise.all([
                api.getAll('students'),
                api.getAll('events'),
                api.getAll('payments'),
                api.getAll('users')
            ]);

            this.stats.students = students.length;
            this.stats.courses = events.length;
            this.stats.users = users.length;
            
            const totalRevenue = payments.reduce((sum, payment) => sum + payment.amountPaid, 0);
            this.stats.totalRevenue = totalRevenue;
            this.stats.payments = payments.length;

            this.updateStats();
            this.renderRecentStudents(students.slice(0, 5));
            this.renderRecentPayments(payments.slice(0, 5));
            
        } catch (error) {
            Alert.error('Failed to load dashboard data');
        } finally {
            Loader.hide();
        }
    }

    updateStats() {
        const studentsCount = this.element.querySelector('#students-count');
        const coursesCount = this.element.querySelector('#courses-count');
        const paymentsValue = this.element.querySelector('#payments-value');
        const usersCount = this.element.querySelector('#users-count');

        if (studentsCount) studentsCount.textContent = this.stats.students;
        if (coursesCount) coursesCount.textContent = this.stats.courses;
        if (paymentsValue) paymentsValue.textContent = helpers.formatCurrency(this.stats.totalRevenue);
        if (usersCount) usersCount.textContent = this.stats.users;
    }

    renderRecentStudents(students) {
        const container = this.element.querySelector('#recent-students');
        
        if (!students || students.length === 0) {
            container.innerHTML = '<p class="text-muted">No students yet</p>';
            return;
        }

        const list = document.createElement('div');
        list.className = 'list-group list-group-flush';
        
        students.forEach(student => {
            const item = document.createElement('div');
            item.className = 'list-group-item d-flex align-items-center px-0';
            item.innerHTML = `
                <img src="${student.avatar || helpers.createAvatar(student.name)}" 
                     class="student-avatar me-3" 
                     alt="${student.name}">
                <div>
                    <div class="fw-semibold">${student.name}</div>
                    <small class="text-muted">${student.email}</small>
                </div>
            `;
            list.appendChild(item);
        });

        container.appendChild(list);
    }

    renderRecentPayments(payments) {
        const container = this.element.querySelector('#recent-payments');
        
        if (!payments || payments.length === 0) {
            container.innerHTML = '<p class="text-muted">No payments yet</p>';
            return;
        }

        const list = document.createElement('div');
        list.className = 'list-group list-group-flush';
        
        payments.forEach(payment => {
            const item = document.createElement('div');
            item.className = 'list-group-item d-flex justify-content-between align-items-center px-0';
            item.innerHTML = `
                <div>
                    <div class="fw-semibold">${payment.name}</div>
                    <small class="text-muted">${payment.date}</small>
                </div>
                <span class="badge bg-success">${helpers.formatCurrency(payment.amountPaid)}</span>
            `;
            list.appendChild(item);
        });

        container.appendChild(list);
    }
}