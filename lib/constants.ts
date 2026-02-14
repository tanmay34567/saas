// App constants

export const ROUTES = {
    HOME: '/',
    LOGIN: '/login',
    SIGNUP: '/signup',
    DASHBOARD: '/dashboard',
    USERS: '/users',
    SETTINGS: '/settings',
} as const;

export const API_URLS = {
    USERS: 'https://jsonplaceholder.typicode.com/users',
} as const;

export const ITEMS_PER_PAGE = 5;
