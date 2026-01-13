import type { ITripTypeEnum } from "../../../src/types/web/bookingPage.types";

export const TRIP_TYPES: Record<
  ITripTypeEnum,
  { id: ITripTypeEnum; name: string }
> = {
  one_way: {
    id: "one_way",
    name: "One Way",
  },
  round_trip: {
    id: "round_trip",
    name: "Round Trip",
  },
  local: {
    id: "local",
    name: "Local",
  },
};

export const BOOKING_FORM_TABS = [
  { id: TRIP_TYPES.one_way.id, label: TRIP_TYPES.one_way.name, icon: "🚗" },
  {
    id: TRIP_TYPES.round_trip.id,
    label: TRIP_TYPES.round_trip.name,
    icon: "🔄",
  },
  { id: TRIP_TYPES.local.id, label: TRIP_TYPES.local.name, icon: "🏠" },
];

export const VEHICLE_TYPES_LIST = [
  {
    id: "sedan-1",
    make: "Toyota",
    model: "Camry",
    year: 2022,
    color: "Silver",
    licensePlate: "",
    driver: null,
    distance: null,
    eta: null,
    features: ["AC", "Music System", "GPS"],
    baseFare: 30,
    pricePerKm: 9,
    timeSurcharge: 34,
    image: "/car/sedan-prime.png",
  },
  {
    id: "sedan-2",
    make: "Honda",
    model: "Civic",
    year: 2021,
    color: "Black",
    licensePlate: "",
    driver: null,
    distance: null,
    eta: null,
    features: ["AC", "Music System", "WiFi"],
    baseFare: 30,
    pricePerKm: 9,
    timeSurcharge: 32,
    image: "/car/sedan-prime.png",
  },
  {
    id: "suv-1",
    make: "Toyota",
    model: "RAV4",
    year: 2023,
    color: "White",
    licensePlate: "",
    driver: null,
    distance: null,
    eta: null,
    features: ["AC", "Music System", "Extra Space"],
    baseFare: 35,
    pricePerKm: 11,
    timeSurcharge: 38,
    image: "/car/suv-prime.png",
  },
  {
    id: "suv-2",
    make: "Honda",
    model: "CR-V",
    year: 2022,
    color: "Blue",
    licensePlate: "",
    driver: null,
    distance: null,
    eta: null,
    features: ["AC", "Music System", "Child Seat"],
    baseFare: 35,
    pricePerKm: 11,
    timeSurcharge: 36,
    image: "/car/suv-prime.png",
  },
  {
    id: "sedan-premium",
    make: "BMW",
    model: "5 Series",
    year: 2023,
    color: "Black",
    licensePlate: "",
    driver: null,
    distance: null,
    eta: null,
    features: ["Premium AC", "Premium Sound", "WiFi", "Charging"],
    baseFare: 50,
    pricePerKm: 15,
    timeSurcharge: 45,
    image: "/car/sedan-prime.png",
  },
];

export const BOOKING_STATUS = {
  PENDING: "pending",
  ASSIGNED: "assigned",
  IN_PROGRESS: "in_progress",
  COMPLETED: "completed",
  CANCELLED: "cancelled",
  REJECTED: "rejected",
};
