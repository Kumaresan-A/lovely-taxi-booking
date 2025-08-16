export interface IVehicleType {
  id?: number;
  name: string;
  description?: string;
  base_fare: number;
  per_km_rate: number;
  per_hour_rate: number;
  is_active?: boolean;
  created_at?: string | null;
  updated_at?: string | null;
}
