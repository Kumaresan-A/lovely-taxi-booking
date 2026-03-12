import BookingsPageClient from "@/components/Dashboard/Bookings/BookingsPageClient";
import { VEHICLE_TYPES_RESPONSE } from "@/lib/apiResponses/vehicleTypes.constant";
import { getVehicleTypes } from "@/lib/web/services/vehicleTypeService";

const VEHICLE_TYPES_PAGE_LIMIT = 50;

const BookingsPage = async () => {
  let vehicleTypes = VEHICLE_TYPES_RESPONSE.data || [];

  try {
    const response = await getVehicleTypes({
      page: 1,
      limit: VEHICLE_TYPES_PAGE_LIMIT,
      isActive: true,
    });

    if (Array.isArray(response.data) && response.data.length > 0) {
      vehicleTypes = response.data;
    }
  } catch (error) {
    console.error("Failed to fetch vehicle types for bookings page:", error);
  }

  return <BookingsPageClient vehicleTypes={vehicleTypes} />;
};

export default BookingsPage;
