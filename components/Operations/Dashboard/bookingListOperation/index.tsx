"use client";

import { useCallback, useEffect, useState } from "react";

import { getBookings } from "@/lib/web/services/bookingService";
import type { ApiResponse } from "@/src/types/web/api.types";
import type { IBookingListTypes } from "@/src/types/web/bookingPage.types";

interface IGetBookingsParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  fromDate?: string;
  toDate?: string;
  vehicleType?: string;
}

import type { IUseBookingListReturn } from "@/src/types/web/bookingOperation.types";

interface IGetBookingsParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  fromDate?: string;
  toDate?: string;
  vehicleType?: string;
}

const useBookingList = (): IUseBookingListReturn => {
  const [bookings, setBookings] = useState<IBookingListTypes[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Pagination state
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1,
  });

  // Filters state
  const [filters, setFilters] = useState<{
    search: string;
    status: string;
    fromDate: string;
    toDate: string;
    vehicleType: string;
  }>({
    search: "",
    status: "",
    fromDate: "",
    toDate: "",
    vehicleType: "",
  });

  const fetchBookings = useCallback(async () => {
    try {
      setError(null);
      setIsLoading(true);
      const params: IGetBookingsParams = {
        page: pagination.page,
        limit: pagination.limit,
      };

      if (filters.search) params.search = filters.search;
      if (filters.status) params.status = filters.status;
      if (filters.fromDate) params.fromDate = filters.fromDate;
      if (filters.toDate) params.toDate = filters.toDate;
      if (filters.vehicleType) params.vehicleType = filters.vehicleType;

      const response: ApiResponse<IBookingListTypes> =
        await getBookings(params);
      if (response.data?.success) {
        setBookings(response.data.data || []);
        setPagination((prev) => ({
          ...prev,
          total: response.data.pagination?.total || 0,
          totalPages: response.data.pagination?.totalPages || 1,
        }));
      } else {
        setError("Failed to load bookings");
      }
    } catch (err) {
      setError("An error occurred while fetching bookings");
    } finally {
      setIsLoading(false);
    }
  }, [pagination.page, pagination.limit, filters]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  const setPage = (page: number) =>
    setPagination((prev) => ({ ...prev, page }));
  const setLimit = (limit: number) =>
    setPagination((prev) => ({ ...prev, limit }));
  const setSearch = (search: string) =>
    setFilters((prev) => ({ ...prev, search }));
  const setStatusFilter = (status: string) =>
    setFilters((prev) => ({ ...prev, status }));
  const setDateRange = (fromDate: string, toDate: string) =>
    setFilters((prev) => ({ ...prev, fromDate, toDate }));
  const setVehicleTypeFilter = (vehicleType: string) =>
    setFilters((prev) => ({ ...prev, vehicleType: vehicleType.toLowerCase() }));

  const refreshBookings = () => fetchBookings();

  return {
    bookings,
    isLoading,
    error,
    pagination,
    filters,
    setPage,
    setLimit,
    setSearch,
    setStatusFilter,
    setDateRange,
    setVehicleTypeFilter,
    refreshBookings,
  };
};

export default useBookingList;
