export interface IVehicleType {
  id?: number;
  name: string;
  description?: string;
  base_fare: string;
  per_km_rate: string;
  per_hour_rate: string;
  is_active?: boolean;
  created_at?: string | null;
  updated_at?: string | null;
}
