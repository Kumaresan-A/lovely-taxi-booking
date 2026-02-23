import { getVehicles } from "../../lib/web/services/vehicleService";
import { getVehicleTypes } from "../../lib/web/services/vehicleTypeService";

import ServicesPageClient from "./ServicesPageClient";

// Server Component - fetches data with revalidation
export default async function ServicesPage() {
  try {
    // Fetch both vehicle types and vehicles from API
    const [vehicleTypesResponse, vehiclesResponse] = await Promise.all([
      getVehicleTypes({ page: 1, limit: 100 }),
      getVehicles({ page: 1, limit: 100 }),
    ]);

    const vehicleTypes = vehicleTypesResponse.data;
    const vehicles = vehiclesResponse.data;

    return (
      <ServicesPageClient vehicleTypes={vehicleTypes} vehicles={vehicles} />
    );
  } catch (error) {
    console.error("Failed to fetch data:", error);

    // Fallback to empty arrays if API fails
    return <ServicesPageClient vehicleTypes={[]} vehicles={[]} />;
  }
}
