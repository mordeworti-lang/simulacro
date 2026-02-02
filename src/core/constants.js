export const ROLES = {
    ADMIN: 'admin',
    VISITOR: 'visitor'
};

export const ALERT_TYPES = {
    SUCCESS: 'success',
    ERROR: 'danger',
    WARNING: 'warning',
    INFO: 'info'
};

export const HTTP_STATUS = {
    OK: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    SERVER_ERROR: 500
};

export const VALIDATION_MESSAGES = {
    REQUIRED_FIELD: 'This field is required',
    INVALID_EMAIL: 'Please enter a valid email address',
    MIN_LENGTH: 'Minimum length is',
    MAX_LENGTH: 'Maximum length is',
    POSITIVE_NUMBER: 'Value must be a positive number',
    NUMERIC_ONLY: 'Only numeric values are allowed'
};

export const SUCCESS_MESSAGES = {
    LOGIN: 'Login successful',
    REGISTER: 'Registration successful',
    CREATE: 'Record created successfully',
    UPDATE: 'Record updated successfully',
    DELETE: 'Record deleted successfully',
    EVENT_REGISTER: 'Successfully registered for event'
};

export const ERROR_MESSAGES = {
    LOGIN_FAILED: 'Invalid email or password',
    NETWORK_ERROR: 'Network error. Please try again',
    SERVER_ERROR: 'Server error. Please try again later',
    NOT_FOUND: 'Record not found',
    UNAUTHORIZED: 'Unauthorized access',
    VALIDATION_FAILED: 'Please fix the validation errors',
    EVENT_FULL: 'Event is full. Cannot register',
    ALREADY_REGISTERED: 'Already registered for this event'
};