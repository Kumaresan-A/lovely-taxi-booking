export const API_ROUTES = {
  // Booking endpoints
  bookings: {
    base: '/bookings',
    byId: (id: string) => `/bookings/${id}`,
    list: '/bookings',
    create: '/bookings',
    update: '/bookings',
    delete: '/bookings',
  },
}
