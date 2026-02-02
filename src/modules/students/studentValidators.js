import { validators } from '../../utils/validators.js';

export const studentValidators = {
    validateStudent(data) {
        return validators.validateForm({
            name: {
                value: data.name,
                rules: [
                    (val) => validators.isRequired(val),
                    (val) => validators.minLength(val, 3),
                    (val) => validators.maxLength(val, 50)
                ]
            },
            email: {
                value: data.email,
                rules: [
                    (val) => validators.isRequired(val),
                    (val) => validators.isEmail(val)
                ]
            },
            phone: {
                value: data.phone,
                rules: [
                    (val) => validators.isRequired(val),
                    (val) => validators.isNumeric(val),
                    (val) => validators.minLength(val, 10),
                    (val) => validators.maxLength(val, 15)
                ]
            },
            enrollNumber: {
                value: data.enrollNumber,
                rules: [
                    (val) => validators.isRequired(val),
                    (val) => validators.isNumeric(val)
                ]
            },
            dateOfAdmission: {
                value: data.dateOfAdmission,
                rules: [
                    (val) => validators.isRequired(val)
                ]
            }
        });
    }
};