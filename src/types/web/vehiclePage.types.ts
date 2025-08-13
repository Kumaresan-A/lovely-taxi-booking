import z from "zod";
import { webVehicleSchema } from "../../../lib/web/Validations/dashboard/vehicle.validations";

export interface IVehicle {
  id: number;
  license_plate_number: string;
  color: string;
  model: string;
  vehicle_type: IVehicleType;
  year: number;
  date_of_purchase: string;
  owner_name: string;
  owner_surname: string;
  registration_end_date: string;
  tax_paid_until: string;
  commercial_permit_end_date: string;
  fitness_expiry_date: string;
  insurance_expiry_date: string;
  puc_expiry_date: string;
  status: string;
  created_at: string;
  updated_at: string;
  is_active: boolean;
}

export interface IVehiclePagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface IVehicleListResponse {
  success: boolean;
  data: IVehicle[];
  pagination: IVehiclePagination;
  error: string | null;
}

// Params for getVehicles API
export interface IGetVehiclesParams {
  page?: number;
  limit?: number;
  search?: string;
  type?: string;
  status?: string;
  isActive?: boolean;
}

// Return type for useVehicleList hook
export interface IUseVehicleListReturn {
  vehicles: IVehicle[];
  isLoading: boolean;
  error: string | null;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  filters: {
    search: string;
    type: string;
    status: string;
    isActive: boolean | null;
  };
  setPage: (page: number) => void;
  setLimit: (limit: number) => void;
  setSearch: (search: string) => void;
  setTypeFilter: (type: string) => void;
  setStatusFilter: (status: string) => void;
  setIsActiveFilter: (isActive: boolean | null) => void;
  refreshVehicles: () => void;
}

export type IVehicleFormValues = z.infer<typeof webVehicleSchema>;

export interface IAddVehicleModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

interface IVehicleType {
  id: number;
  name: string;
  description: string;
  base_fare: string;
  per_km_rate: string;
  per_hour_rate: string;
}
