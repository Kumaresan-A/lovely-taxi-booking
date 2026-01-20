import { useCallback, useEffect, useState } from "react";

import { getVehicleTypes } from "@/lib/web/services/vehicleTypeService";
import type { IVehicleType } from "@/src/types/web/vehicleType.types";

interface IUseVehicleTypesForWidgetReturn {
  vehicleTypes: IVehicleType[];
  isLoading: boolean;
  error: string | null;
  refreshVehicleTypes: () => Promise<void>;
}

export function useVehicleTypesForWidget(): IUseVehicleTypesForWidgetReturn {
  const [vehicleTypes, setVehicleTypes] = useState<IVehicleType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchVehicleTypes = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await getVehicleTypes({
        page: 1,
        limit: 50, // Get more vehicle types for the widget
        isActive: true, // Only fetch active vehicle types
      });

      setVehicleTypes(response.data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to fetch vehicle types"
      );
      console.error("Error fetching vehicle types for widget:", err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchVehicleTypes();
  }, [fetchVehicleTypes]);

  return {
    vehicleTypes,
    isLoading,
    error,
    refreshVehicleTypes: fetchVehicleTypes,
  };
}
