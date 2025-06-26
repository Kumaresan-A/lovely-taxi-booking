// Types for frontend (web)

export interface BookingRequest {
  pickupAddress: string;
  dropoffAddress: string;
  bookingDate: string;
  bookingTime: string;
  vehicleType: string;
  price: number;
  id?: number;
  status?: string;
  [key: string]: any;
}

export interface BookingResponse {
  success: boolean;
  data: any;
  message?: string;
  [key: string]: any;
}
