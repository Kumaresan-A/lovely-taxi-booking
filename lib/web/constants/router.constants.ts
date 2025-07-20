export const PAGE_ROUTES = {
    LOGIN: '/login',
    REGISTER: '/register',
    FORGOT_PASSWORD: '/forgot-password',
    RESET_PASSWORD: '/reset-password',
    DASHBOARD: '/dashboard',
    HOME: '/',
    LOGOUT: '/logout',
    SETTINGS: '/settings',

    // Auth routes
    AUTH: {
        DASHBOARD: '/auth/dashboard',
        BOOKING: '/auth/bookings',
        SETTINGS: '/auth/settings',
        USERS: '/auth/users',
        DRIVER_LIST: '/auth/driver-list',
        PROFILE: '/auth/profile'
    }
};

export const USER_ROLES = {
    ADMIN: 'admin',
    USER: 'user',
}

export const MENU_LIST = {
    ADMIN: [
        {
            title: 'Dashboard',
            href: PAGE_ROUTES.DASHBOARD,
            icon: 'Dashboard',
        }, {
            title: 'Bookings',
            href: PAGE_ROUTES.AUTH.BOOKING,
            icon: 'Bookings',
        }, {
            title: 'Users',
            href: PAGE_ROUTES.AUTH.USERS,
            icon: 'Users',
        }, {
            title: 'Driver List',
            href: PAGE_ROUTES.AUTH.DRIVER_LIST,
            icon: 'Driver List',
        }, {
            title: 'Settings',
            href: PAGE_ROUTES.AUTH.SETTINGS,
            icon: 'Settings',
        }, {
            title: 'Logout',
            href: PAGE_ROUTES.LOGOUT,
            icon: 'Logout',
        }
    ],
    USER: [
        {
            title: 'Dashboard',
            href: PAGE_ROUTES.DASHBOARD,
            icon: 'Dashboard',
        }, {
            title: 'Bookings',
            href: PAGE_ROUTES.AUTH.BOOKING,
            icon: 'Bookings',
        }, {
            title: 'Logout',
            href: PAGE_ROUTES.LOGOUT,
            icon: 'Logout',
        }
    ]
}
