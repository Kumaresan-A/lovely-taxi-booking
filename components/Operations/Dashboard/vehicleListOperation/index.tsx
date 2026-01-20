"use client";

import { useCallback, useEffect, useState } from "react";

import type {
  IGetVehiclesParams,
  IUseVehicleListReturn,
  IVehicle,
} from "@/src/types/web/vehiclePage.types";

import { getVehicles } from "../../../../lib/web/services/vehicleService";

const useVehicleList = (): IUseVehicleListReturn => {
  const [vehicles, setVehicles] = useState<IVehicle[]>([]);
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
  const [filters, setFilters] = useState({
    search: "",
    model: "",
    status: "",
    isActive: "",
  });

  const fetchVehicles = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const params: IGetVehiclesParams = {
        page: pagination.page,
        limit: pagination.limit,
      };
      if (filters.search) params.search = filters.search;
      if (filters.model) params.model = filters.model;
      if (filters.status) params.status = filters.status;
      if (filters.isActive) params.isActive = filters.isActive;

      const response = await getVehicles(params);

      if (response.success) {
        setVehicles(response.data);
        setPagination((prev) => ({
          ...prev,
          total: response.pagination?.total || 0,
          totalPages: response.pagination?.totalPages || 1,
        }));
      } else {
        setError(response.error || "Failed to load vehicles");
      }
    } catch (err) {
      setError("An error occurred while fetching vehicles");
    } finally {
      setIsLoading(false);
    }
  }, [pagination.page, pagination.limit, filters]);

  useEffect(() => {
    fetchVehicles();
  }, [fetchVehicles]);

  const setPage = (page: number) =>
    setPagination((prev) => ({ ...prev, page }));
  const setLimit = (limit: number) =>
    setPagination((prev) => ({ ...prev, limit }));
  const setSearch = (search: string) =>
    setFilters((prev) => ({ ...prev, search }));
  const setTypeFilter = (model: string) =>
    setFilters((prev) => ({ ...prev, model }));
  const setStatusFilter = (status: string) =>
    setFilters((prev) => ({ ...prev, status }));
  const setIsActiveFilter = (isActive: string) =>
    setFilters((prev) => ({ ...prev, isActive }));

  const refreshVehicles = () => fetchVehicles();

  return {
    vehicles,
    isLoading,
    error,
    pagination,
    filters,
    setPage,
    setLimit,
    setSearch,
    setTypeFilter,
    setStatusFilter,
    setIsActiveFilter,
    refreshVehicles,
  };
};

export { useVehicleList };
