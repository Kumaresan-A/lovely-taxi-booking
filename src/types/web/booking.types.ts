// Types for frontend (web)

import z from "zod";
import { FORM_SCHEMA } from "../../../lib/Validations/bookingForm.validation";

export interface IVehicleType {
  id: string;
  make: string;
  model: string;
  year: number;
  color: string;
  licensePlate: string;
  driver: IDriver | null;
  distance: number | null;
  eta: number | null;
  features: string[];
  baseFare: number;
  pricePerKm: number;
  timeSurcharge: number;
  image: string;
}

export interface IDriver {
  name: string;
  rating: number;
  trips: number;
}

export interface IVehicleTypeProps {
  handleVehicleSelect: (_vehicleType: string) => void;
  handleClosePopup: () => void;
}

export interface IBookingRequest extends z.infer<typeof FORM_SCHEMA> {
    id?: number,
    pickup_location: { lat: number, lng: number },
    pickup_address: string,
    dropoff_location: { lat: number, lng: number },
    dropoff_address: string,
    booking_time: string,
    status: string,
    vehicle_type: string,
    price: number
}

export interface IBookingResponse {
  success: boolean;
  data: any;
  message?: string;
}

export interface IBookingFormNewProps {
  isLoading: boolean;
  handleFormSubmit: (data: any) => void;
  resetTrigger?: boolean;
}
