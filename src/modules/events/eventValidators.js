import { validators } from '../../utils/validators.js';

export const eventValidators = {
    validateEvent(data) {
        return validators.validateForm({
            name: {
                value: data.name,
                rules: [
                    (val) => validators.isRequired(val),
                    (val) => validators.minLength(val, 5),
                    (val) => validators.maxLength(val, 100)
                ]
            },
            description: {
                value: data.description,
                rules: [
                    (val) => validators.isRequired(val),
                    (val) => validators.minLength(val, 10)
                ]
            },
            date: {
                value: data.date,
                rules: [
                    (val) => validators.isRequired(val)
                ]
            },
            location: {
                value: data.location,
                rules: [
                    (val) => validators.isRequired(val),
                    (val) => validators.minLength(val, 3)
                ]
            },
            capacity: {
                value: data.capacity,
                rules: [
                    (val) => validators.isRequired(val),
                    (val) => validators.isPositive(val)
                ]
            }
        });
    }
};