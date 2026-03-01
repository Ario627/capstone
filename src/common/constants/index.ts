// Application-wide constants 

export const COOKIE_REFRESH_TOKEN = 'refresh_token';
export const IS_PUBLIC_KEY = 'isPublic';
export const ROLES_KEY = 'roles';

export const PAGINATION_DEFAULTS = {
    PAGE:  1,
    LIMIT: 20,
    MAX_LIMIT: 100,
} as const;

export const AUDIT_ACTIONS = {
    CREATE: 'CREATE',
    UPDATE: 'UPDATE',
    DELETE: 'DELETE',
    LOGIN: 'LOGIN',
    LOGOUT: 'LOGOUT',
    REGISTER: 'REGISTER',
    REFRESH_TOKEN: 'REFRESH_TOKEN',
    PAYMENT_INITIATED: 'PAYMENT_INITIATED',
    PAYMENT_WEBHOOK: 'PAYMENT_WEBHOOK',
} as const;