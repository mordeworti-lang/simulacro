import { validators } from '../../utils/validators.js';

export const paymentValidators = {
    validatePayment(data) {
        return validators.validateForm({
            name: {
                value: data.name,
                rules: [
                    (val) => validators.isRequired(val),
                    (val) => validators.minLength(val, 3)
                ]
            },
            paymentSchedule: {
                value: data.paymentSchedule,
                rules: [
                    (val) => validators.isRequired(val)
                ]
            },
            billNumber: {
                value: data.billNumber,
                rules: [
                    (val) => validators.isRequired(val)
                ]
            },
            amountPaid: {
                value: data.amountPaid,
                rules: [
                    (val) => validators.isRequired(val),
                    (val) => validators.isPositive(val)
                ]
            },
            balanceAmount: {
                value: data.balanceAmount,
                rules: [
                    (val) => validators.isRequired(val),
                    (val) => {
                        const num = parseFloat(val);
                        if (isNaN(num) || num < 0) {
                            return { valid: false, message: 'Balance amount must be zero or positive' };
                        }
                        return { valid: true };
                    }
                ]
            },
            date: {
                value: data.date,
                rules: [
                    (val) => validators.isRequired(val)
                ]
            },
            studentId: {
                value: data.studentId,
                rules: [
                    (val) => validators.isRequired(val)
                ]
            }
        });
    }
};