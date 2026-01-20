import type { IVehicleType } from "../../../src/types/web/vehicleType.types";

export const VEHICLE_TYPES = {
  SEDAN: "sedan",
  SEDAN_PRIME: "sedan_prime",
  SUV: "suv",
  SUV_PRIME: "suv_prime",
};

export const VEHICLE_TYPES_LIST: IVehicleType[] = [
  {
    id: 1,
    name: "Sedan",
    description: "Standard Sedan car",
    base_fare: 50,
    per_km_rate: 14,
    per_hour_rate: 50,
    is_active: true,
    created_at: "2025-08-05T22:55:37.000Z",
    updated_at: "2025-08-12T20:58:48.000Z",
  },
  {
    id: 3,
    name: "SUV",
    description: "Sport Utility Vehicle for groups or gear",
    base_fare: 80,
    per_km_rate: 19,
    per_hour_rate: 0,
    is_active: true,
    created_at: "2025-08-05T22:55:37.000Z",
    updated_at: "2025-08-05T22:55:37.000Z",
  },
  {
    id: 4,
    name: "SUV Prime",
    description: "Luxury SUV with top features",
    base_fare: 100,
    per_km_rate: 20,
    per_hour_rate: 0,
    is_active: true,
    created_at: "2025-08-05T22:55:37.000Z",
    updated_at: "2025-08-05T22:55:37.000Z",
  },
];
