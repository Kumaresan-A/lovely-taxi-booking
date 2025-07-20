// Types for backend (api)

export interface IBooking {
  id?: number;
  customer_id?: number;
  customer_name: string;
  customer_phone: string;
  pickup_location?: { lat: number; lng: number } | null;
  pickup_address: string;
  dropoff_location?: { lat: number; lng: number } | null;
  dropoff_address: string;
  booking_time: string;
  vehicle_type: string;
  status: 'pending' | 'assigned' | 'in_progress' | 'completed' | 'cancelled';
  fare_amount: number;
  price?: number; // Alias for fare_amount
  distance: number;
  duration?: number;
  notes?: string;
  created_at?: Date;
  updated_at?: Date;
}
