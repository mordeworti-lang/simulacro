import { paymentsService } from './paymentsService.js';
import { router } from '../../router.js';
import { config } from '../../core/config.js';
import { Alert } from '../../components/Alert.js';
import { Loader } from '../../components/Loader.js';
import { AuthGuard } from '../auth/authGuard.js';
import { SUCCESS_MESSAGES } from '../../core/constants.js';
import { helpers } from '../../utils/helpers.js';

export class PaymentsList {
    constructor() {
        this.element = null;
        this.payments = [];
    }

    async render() {
        const container = document.createElement('div');
        
        const isAdmin = AuthGuard.isAdmin();
        
        container.innerHTML = `
            <div class="page-header">
                <h1 class="page-title">Payment Details</h1>
                ${isAdmin ? `
                    <button class="btn btn-add" id="add-payment-btn">
                        <i class="bi bi-plus-lg me-2"></i>ADD NEW PAYMENT
                    </button>
                ` : ''}
            </div>

            <div class="data-table">
                <div class="table-responsive">
                    <table class="table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Payment Schedule</th>
                                <th>Bill Number</th>
                                <th>Amount Paid</th>
                                <th>Balance Amount</th>
                                <th>Date</th>
                                ${isAdmin ? '<th>Actions</th>' : ''}
                            </tr>
                        </thead>
                        <tbody id="payments-tbody">
                            <tr>
                                <td colspan="${isAdmin ? 7 : 6}" class="text-center">Loading...</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        `;

        this.element = container;
        this.attachEventListeners();
        await this.loadPayments();
        
        return container;
    }

    attachEventListeners() {
        if (AuthGuard.isAdmin()) {
            const addBtn = this.element.querySelector('#add-payment-btn');
            if (addBtn) {
                addBtn.addEventListener('click', () => {
                    router.navigate(config.ROUTES.PAYMENTS_CREATE);
                });
            }
        }
    }

    async loadPayments() {
        try {
            Loader.show();
            this.payments = await paymentsService.getAll();
            this.renderPayments();
        } catch (error) {
            Alert.error('Failed to load payments');
            this.renderEmpty();
        } finally {
            Loader.hide();
        }
    }

    renderPayments() {
        const tbody = this.element.querySelector('#payments-tbody');
        const isAdmin = AuthGuard.isAdmin();
        
        if (!this.payments || this.payments.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="${isAdmin ? 7 : 6}" class="text-center text-muted">No payments found</td>
                </tr>
            `;
            return;
        }

        tbody.innerHTML = '';
        
        this.payments.forEach(payment => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${payment.name}</td>
                <td>${payment.paymentSchedule}</td>
                <td>${payment.billNumber}</td>
                <td>${helpers.formatCurrency(payment.amountPaid)}</td>
                <td>${helpers.formatCurrency(payment.balanceAmount)}</td>
                <td>${payment.date}</td>
                ${isAdmin ? `
                    <td>
                        <div class="action-btns">
                            <button class="btn-action btn-edit" data-id="${payment.id}" title="Edit">
                                <i class="bi bi-pencil"></i>
                            </button>
                            <button class="btn-action btn-delete" data-id="${payment.id}" title="Delete">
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
                router.navigate(`${config.ROUTES.PAYMENTS_EDIT}/${id}`);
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
        if (!confirm('Are you sure you want to delete this payment?')) {
            return;
        }

        try {
            Loader.show();
            await paymentsService.delete(id);
            Alert.success(SUCCESS_MESSAGES.DELETE);
            await this.loadPayments();
        } catch (error) {
            Alert.error('Failed to delete payment');
        } finally {
            Loader.hide();
        }
    }

    renderEmpty() {
        const tbody = this.element.querySelector('#payments-tbody');
        const isAdmin = AuthGuard.isAdmin();
        tbody.innerHTML = `
            <tr>
                <td colspan="${isAdmin ? 7 : 6}" class="text-center text-danger">
                    Failed to load payments. Please try again.
                </td>
            </tr>
        `;
    }
}