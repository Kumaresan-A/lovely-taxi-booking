// Types for frontend (web)

import type { UseFormReturn } from "react-hook-form";
import type z from "zod";

import type { FORM_SCHEMA } from "../../../lib/web/Validations/bookingForm.validation";
import type { IBooking } from "../api/bookingApi.types";

export type ITripTypeEnum = "one_way" | "round_trip" | "local";

export interface IVehicleType {
  id: number;
  name: string;
  description: string;
  base_fare: string; // using string since API gives "60.00"
  per_km_rate: string; // same here
  per_hour_rate: string;
  is_active: boolean;
  created_at: string; // ISO datetime string
  updated_at: string; // ISO datetime string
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
  price?: number;
  tripType: ITripTypeEnum;
  fareAmount?: number | null;
  distance?: number | null;
  notes?: string | null;
}

export interface IBookingResponse {
  success: boolean;
  data: any;
  message?: string;
}

export interface IBookingFormNewProps {
  form?: UseFormReturn<any>;
  isLoading: boolean;
  handleFormSubmit: (data: any) => void;
  resetTrigger?: boolean;
  initialValues?: IBookingListTypes;
  mode?: "create" | "edit" | "view";
}

export type IBookingListTypes = Required<IBooking>;

export interface IBookingsComponentProps {
  bookings: IBookingListTypes[];
  isLoading: boolean;
  error: string | null;
  onRefresh: () => void;
}
