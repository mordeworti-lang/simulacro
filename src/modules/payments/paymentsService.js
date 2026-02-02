import { api } from '../../api.js';

export class PaymentsService {
    async getAll() {
        try {
            return await api.getAll('payments');
        } catch (error) {
            throw error;
        }
    }

    async getById(id) {
        try {
            return await api.getById('payments', id);
        } catch (error) {
            throw error;
        }
    }

    async create(paymentData) {
        try {
            return await api.create('payments', paymentData);
        } catch (error) {
            throw error;
        }
    }

    async update(id, paymentData) {
        try {
            return await api.update('payments', id, paymentData);
        } catch (error) {
            throw error;
        }
    }

    async delete(id) {
        try {
            return await api.remove('payments', id);
        } catch (error) {
            throw error;
        }
    }

    async getByStudentId(studentId) {
        try {
            const payments = await this.getAll();
            return payments.filter(payment => payment.studentId === studentId);
        } catch (error) {
            throw error;
        }
    }
}

export const paymentsService = new PaymentsService();