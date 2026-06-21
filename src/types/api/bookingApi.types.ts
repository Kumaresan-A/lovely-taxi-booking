// Types for backend (api)

import type { ITripTypeEnum } from "../web/bookingPage.types";

export interface IBooking {
  id?: number;
  customer_id?: number;
  driver_id?: number;
  customer_name: string;
  customer_phone: string;
  pickup_location?: { lat: number; lng: number } | null;
  pickup_address: string;
  dropoff_location?: { lat: number; lng: number } | null;
  dropoff_address: string;
  pickup_datetime?: string;
  return_datetime?: string;
  trip_type: ITripTypeEnum;
  local_hours?: number;
  vehicle_type?: string;
  status:
    | "pending"
    | "assigned"
    | "in_progress"
    | "completed"
    | "cancelled"
    | "rejected";
  fare_amount?: number;
  price?: number; // Alias for fare_amount
  distance?: number;
  duration?: number;
  notes?: string;
  created_at?: Date;
  updated_at?: Date;
}

export interface ICreateBookingRequest {
  customer_name: string;
  customer_phone: string;
  pickup_location?: { lat: number; lng: number };
  pickup_address: string;
  dropoff_location?: { lat: number; lng: number };
  dropoff_address: string;
  pickup_datetime?: string;
  return_datetime?: string;
  trip_type: ITripTypeEnum;
  local_hours?: number;
  vehicle_type?: string;
  status?:
    | "pending"
    | "assigned"
    | "in_progress"
    | "completed"
    | "cancelled"
    | "rejected";
  fare_amount?: number;
  price?: number;
  distance?: number;
  notes?: string;
  driver_id?: number;
}

export interface IUpdateBookingRequest {
  customer_name?: string;
  customer_phone?: string;
  pickup_location?: { lat: number; lng: number };
  pickup_address?: string;
  dropoff_location?: { lat: number; lng: number };
  dropoff_address?: string;
  pickup_datetime?: string;
  return_datetime?: string;
  trip_type?: ITripTypeEnum;
  local_hours?: number;
  vehicle_type?: string;
  status?:
    | "pending"
    | "assigned"
    | "in_progress"
    | "completed"
    | "cancelled"
    | "rejected";
  fare_amount?: number;
  price?: number;
  distance?: number;
  notes?: string;
  driver_id?: number;
}
