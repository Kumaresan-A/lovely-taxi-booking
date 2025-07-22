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
        DASHBOARD: '/dashboard',
        BOOKINGS: '/bookings',
        SETTINGS: '/settings',
        USERS: '/users',
        DRIVER_LIST: '/driver-list',
        PROFILE: '/profile'
    }
};

export const USER_ROLES = {
    ADMIN: 'admin',
    CUSTOMER: 'customer',
    DRIVER: 'driver'
}

export const MENU_LIST = {
    [USER_ROLES.ADMIN]: [
        {
            title: 'Dashboard',
            href: PAGE_ROUTES.DASHBOARD,
            icon: 'Dashboard',
        }, {
            title: 'Bookings',
            href: PAGE_ROUTES.AUTH.BOOKINGS,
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
    [USER_ROLES.DRIVER]: [
        {
            title: 'Dashboard',
            href: PAGE_ROUTES.DASHBOARD,
            icon: 'Dashboard',
        }, {
            title: 'Bookings',
            href: PAGE_ROUTES.AUTH.BOOKINGS,
            icon: 'Bookings',
        }, {
            title: 'Logout',
            href: PAGE_ROUTES.LOGOUT,
            icon: 'Logout',
        }
    ]
}
