import { PAGE_ROUTES } from "./router.constants"

export const USER_ROLES = {
  ADMIN: 'admin',
  CUSTOMER: 'customer',
  DRIVER: 'driver'
}

export const USER_STATUS = {
    ACTIVE: 'active',
    IN_ACTIVE: 'inactive',
    SUSPENDED: 'suspended'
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
          title: 'Vehicle List',
          href: PAGE_ROUTES.AUTH.VEHICLE_LIST,
          icon: 'Vehicle List',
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
