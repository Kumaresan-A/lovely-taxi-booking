import { useCallback, useEffect, useState } from "react";
import { IVehicleType } from "../../../../lib/api/vehicle-type/vehicle.model";
import { IPagination } from "../../../../src/types/web/common.types";

interface IFilters {
  search: string;
  isActive?: boolean;
}

interface IUseVehicleTypesReturn {
  vehicleTypes: IVehicleType[];
  isLoading: boolean;
  error: string | null;
  pagination: IPagination;
  filters: IFilters;
  setPage: (page: number) => void;
  setLimit: (limit: number) => void;
  setSearch: (search: string) => void;
  setIsActiveFilter: (isActive: boolean) => void;
  refreshVehicleTypes: () => Promise<void>;
  createVehicleType: (data: Omit<IVehicleType, "id">) => Promise<IVehicleType>;
  updateVehicleType: (
    id: number,
    data: Partial<IVehicleType>
  ) => Promise<IVehicleType>;
  deleteVehicleType: (id: number) => Promise<void>;
}

export function useVehicleTypes(): IUseVehicleTypesReturn {
  const [vehicleTypes, setVehicleTypes] = useState<IVehicleType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState<IPagination>({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  });
  const [filters, setFilters] = useState<IFilters>({
    search: "",
    isActive: undefined,
  });

  const fetchVehicleTypes = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const queryParams = new URLSearchParams({
        page: pagination.page.toString(),
        limit: pagination.limit.toString(),
        ...(filters.search && { search: filters.search }),
      });

      const response = await fetch(
        `/api/dashboard/vehicle-types?${queryParams}`
      );
      const data = await response.json();

      if (!data.success) {
        throw new Error(data.message || "Failed to fetch vehicle types");
      }

      setVehicleTypes(data.data);
      setPagination((prev) => ({
        ...prev,
        total: data.pagination.total,
        totalPages: data.pagination.totalPages,
      }));
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setIsLoading(false);
    }
  }, [pagination.page, pagination.limit, filters.search]);

  useEffect(() => {
    fetchVehicleTypes();
  }, [fetchVehicleTypes]);

  useEffect(() => {
    fetchVehicleTypes();
  }, [pagination.page, pagination.limit, filters.search]);

  const setPage = useCallback((page: number) => {
    setPagination((prev) => ({ ...prev, page }));
  }, []);

  const setLimit = useCallback((limit: number) => {
    setPagination((prev) => ({ ...prev, limit, page: 1 }));
  }, []);

  const setSearch = useCallback((search: string) => {
    setFilters((prev) => ({ ...prev, search }));
    setPagination((prev) => ({ ...prev, page: 1 }));
  }, []);

  const setIsActiveFilter = useCallback((isActive: boolean) => {
    setFilters((prev) => ({ ...prev, isActive }));
    setPagination((prev) => ({ ...prev, page: 1 }));
  }, []);

  const createVehicleType = async (
    data: Omit<IVehicleType, "id">
  ): Promise<IVehicleType> => {
    const response = await fetch("/api/dashboard/vehicle-types", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!result.success) {
      throw new Error(result.message || "Failed to create vehicle type");
    }

    await fetchVehicleTypes();
    return result.data;
  };

  const updateVehicleType = async (
    id: number,
    data: Partial<IVehicleType>
  ): Promise<IVehicleType> => {
    const response = await fetch("/api/dashboard/vehicle-types", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...data }),
    });

    const result = await response.json();

    if (!result.success) {
      throw new Error(result.message || "Failed to update vehicle type");
    }

    await fetchVehicleTypes();
    return result.data;
  };

  const deleteVehicleType = async (id: number): Promise<void> => {
    const response = await fetch(`/api/dashboard/vehicle-types?id=${id}`, {
      method: "DELETE",
    });

    const result = await response.json();

    if (!result.success) {
      throw new Error(result.message || "Failed to delete vehicle type");
    }

    await fetchVehicleTypes();
  };

  return {
    vehicleTypes,
    isLoading,
    error,
    pagination,
    filters,
    setPage,
    setLimit,
    setSearch,
    setIsActiveFilter,
    refreshVehicleTypes: fetchVehicleTypes,
    createVehicleType,
    updateVehicleType,
    deleteVehicleType,
  };
}
