// Types for frontend (web)

import { UseFormReturn } from "react-hook-form";
import z from "zod";
import { FORM_SCHEMA } from "../../../lib/web/Validations/bookingForm.validation";
import { IBooking } from "../api/bookingApi.types";

export type ITripTypeEnum = "one_way" | "round_trip" | "local";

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
