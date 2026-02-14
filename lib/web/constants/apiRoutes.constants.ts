export const API_ROUTES = {
  // Auth endpoints
  auth: {
    login: "auth/login",
    register: "auth/register",
    refresh: "auth/refresh",
    forgotPassword: "auth/forgot-password",
    otpCreate: "auth/otp/create",
    otpVerify: "auth/otp/verify",
  },
  // Booking endpoints
  bookings: {
    base: "dashboard/bookings",
    byId: (id: string) => `bookings/${id}`,
    list: "dashboard/bookings",
    create: "dashboard/bookings",
    update: "dashboard/bookings",
    delete: "dashboard/bookings",
  },
  // User endpoints
  users: {
    base: "dashboard/user",
    list: "dashboard/user",
    create: "dashboard/user",
    update: "dashboard/user",
    delete: "dashboard/user",
    byId: (id: string) => `dashboard/user/${id}`,
  },
  // Vehicle list
  vehicleList: {
    list: "dashboard/vehicle-list",
  },
  // Vehicle types
  vehicleTypes: {
    list: "dashboard/vehicle-types",
    create: "dashboard/vehicle-types",
    update: "dashboard/vehicle-types",
    delete: "dashboard/vehicle-types",
  },
};
