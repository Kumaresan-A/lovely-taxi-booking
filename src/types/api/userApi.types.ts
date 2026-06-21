// User-related constants and types for API routes

// User role constants and type
export const userRoles = ["admin", "driver", "customer"] as const;
export type UserRole = (typeof userRoles)[number];

// User status constants and type
export const userStatuses = ["active", "inactive", "suspended"] as const;
export type UserStatus = (typeof userStatuses)[number];

// Driver trip status constants and type
export const driverTripStatuses = ["available", "on_trip", "off_duty"] as const;
export type DriverTripStatus = (typeof driverTripStatuses)[number];
