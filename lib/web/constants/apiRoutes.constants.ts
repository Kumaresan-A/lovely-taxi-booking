export const API_ROUTES = {
  // Auth endpoints
  auth: {
    login: "/auth/login",
    register: "/auth/register",
    refresh: "/auth/refresh",
    forgotPassword: "/auth/forgot-password",
  },
  // Booking endpoints
  bookings: {
    base: "/bookings",
    byId: (id: string) => `/bookings/${id}`,
    list: "/bookings",
    create: "/bookings",
    update: "/bookings",
    delete: "/bookings",
  },
  // User endpoints
  users: {
    base: "/dashboard/user",
    list: "/dashboard/user",
    create: "/dashboard/user",
    update: "/dashboard/user",
    delete: "/dashboard/user",
    byId: (id: string) => `/dashboard/user/${id}`,
  },
};
