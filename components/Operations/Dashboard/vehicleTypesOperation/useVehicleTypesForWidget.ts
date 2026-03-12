import { useCallback, useEffect, useState } from "react";

import { VEHICLE_TYPES_RESPONSE } from "@/lib/apiResponses/vehicleTypes.constant";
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
      // Fallback to constant data if API call fails
      console.warn("API call failed, using fallback data:", err);

      // Transform fallback data to match IVehicleType interface
      const transformedFallbackData = VEHICLE_TYPES_RESPONSE.data.map(
        (vehicle) => ({
          ...vehicle,
          base_fare: parseFloat(vehicle.base_fare),
          per_km_rate: parseFloat(vehicle.per_km_rate),
          per_hour_rate: parseFloat(vehicle.per_hour_rate),
        }),
      );

      setVehicleTypes(transformedFallbackData);
      setError(
        err instanceof Error ? err.message : "Failed to fetch vehicle types",
      );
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
