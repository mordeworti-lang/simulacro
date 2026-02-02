import { VALIDATION_MESSAGES } from '../core/constants.js';

export const validators = {
    isRequired(value) {
        if (value === null || value === undefined || value === '') {
            return { valid: false, message: VALIDATION_MESSAGES.REQUIRED_FIELD };
        }
        return { valid: true };
    },

    isEmail(value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            return { valid: false, message: VALIDATION_MESSAGES.INVALID_EMAIL };
        }
        return { valid: true };
    },

    minLength(value, min) {
        if (value.length < min) {
            return { valid: false, message: `${VALIDATION_MESSAGES.MIN_LENGTH} ${min} characters` };
        }
        return { valid: true };
    },

    maxLength(value, max) {
        if (value.length > max) {
            return { valid: false, message: `${VALIDATION_MESSAGES.MAX_LENGTH} ${max} characters` };
        }
        return { valid: true };
    },

    isNumeric(value) {
        const numericRegex = /^\d+$/;
        if (!numericRegex.test(value)) {
            return { valid: false, message: VALIDATION_MESSAGES.NUMERIC_ONLY };
        }
        return { valid: true };
    },

    isPositive(value) {
        const num = parseFloat(value);
        if (isNaN(num) || num <= 0) {
            return { valid: false, message: VALIDATION_MESSAGES.POSITIVE_NUMBER };
        }
        return { valid: true };
    },

    validateField(value, rules) {
        for (const rule of rules) {
            const result = rule(value);
            if (!result.valid) {
                return result;
            }
        }
        return { valid: true };
    },

    validateForm(fields) {
        const errors = {};
        let isValid = true;

        for (const [fieldName, fieldConfig] of Object.entries(fields)) {
            const { value, rules } = fieldConfig;
            const result = this.validateField(value, rules);
            
            if (!result.valid) {
                errors[fieldName] = result.message;
                isValid = false;
            }
        }

        return { isValid, errors };
    }
};