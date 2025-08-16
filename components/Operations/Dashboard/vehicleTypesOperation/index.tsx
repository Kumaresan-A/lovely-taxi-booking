import {
  createVehicleType,
  deleteVehicleType,
  getVehicleTypes,
  updateVehicleType,
} from "@/lib/web/services/vehicleTypeService";
import { IVehicleType } from "@/src/types/web/vehicleType.types";
import { useCallback, useEffect, useState } from "react";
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

      const data = await getVehicleTypes({
        page: pagination.page,
        limit: pagination.limit,
        search: filters.search,
      });

      setVehicleTypes(data.data.data);
      if (data.data.pagination) {
        setPagination((prev) => ({
          ...prev,
          total: data.data.pagination!.total,
          totalPages: data.data.pagination!.totalPages,
        }));
      }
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

  const handleCreateVehicleType = async (
    data: Omit<IVehicleType, "id">
  ): Promise<IVehicleType> => {
    const result = await createVehicleType(data);
    await fetchVehicleTypes();
    return result;
  };

  const handleUpdateVehicleType = async (
    id: number,
    data: Partial<IVehicleType>
  ): Promise<IVehicleType> => {
    const result = await updateVehicleType(id, data);
    await fetchVehicleTypes();
    return result;
  };

  const handleDeleteVehicleType = async (id: number): Promise<void> => {
    await deleteVehicleType(id);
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
    createVehicleType: handleCreateVehicleType,
    updateVehicleType: handleUpdateVehicleType,
    deleteVehicleType: handleDeleteVehicleType,
  };
}
