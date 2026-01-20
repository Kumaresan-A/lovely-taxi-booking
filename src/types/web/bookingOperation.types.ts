import type { IBookingListTypes } from "./bookingPage.types";

export interface IUseBookingListReturn {
  bookings: IBookingListTypes[];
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
    status: string;
    fromDate: string;
    toDate: string;
    vehicleType: string;
  };
  setPage: (page: number) => void;
  setLimit: (limit: number) => void;
  setSearch: (search: string) => void;
  setStatusFilter: (status: string) => void;
  setDateRange: (fromDate: string, toDate: string) => void;
  setVehicleTypeFilter: (type: string) => void;
  refreshBookings: () => void;
}
