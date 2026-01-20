/* eslint-disable no-duplicate-imports */
import type {
  IBookingRequest,
  IBookingResponse,
} from "../../../src/types/web/bookingPage.types";
import { CustomCLogs } from "../../helpers/logs.helpers";
import { API_ROUTES } from "../../web/constants/apiRoutes.constants";
import type { ApiResponse } from "../apiClient";
import { apiClient } from "../apiClient";

export const createBooking = async (bookingData: IBookingRequest) => {
  try {
    const bookingDataPayload = {
      trip_type: bookingData.tripType,
      customer_name: bookingData.customerName,
      customer_phone: bookingData.customerPhone,
      pickup_location: bookingData.pickupLocation,
      pickup_address: bookingData.pickupAddress,
      dropoff_location: bookingData.dropoffLocation,
      dropoff_address: bookingData.dropoffAddress,
      pickup_datetime: bookingData.pickupDateTime,
      status: bookingData.status,
      vehicle_type: bookingData.vehicleType,
      notes: bookingData.notes,
      return_datetime: bookingData.returnDateTime,
      local_hours: bookingData.localHours,
    };

    return await apiClient.post<ApiResponse<IBookingResponse>>(
      API_ROUTES.bookings.create,
      bookingDataPayload
    );
  } catch (error) {
    CustomCLogs("Error creating booking:", error);
    throw error;
  }
};

export const getBookingById = async (
  id: string
): Promise<ApiResponse<IBookingResponse>> => {
  try {
    return await apiClient.get<IBookingResponse>(
      `${API_ROUTES.bookings.byId}/${id}`
    );
  } catch (error) {
    CustomCLogs(`Error fetching booking ${id}:`, error);
    throw error;
  }
};

export const updateBooking = async (
  bookingData: Partial<IBookingRequest>,
  id?: number
): Promise<ApiResponse<IBookingResponse>> => {
  try {
    return await apiClient.put<IBookingResponse>(
      `${API_ROUTES.bookings.update}/${id}`,
      bookingData
    );
  } catch (error) {
    CustomCLogs(`Error updating booking ${id}:`, error);
    throw error;
  }
};

export const deleteBooking = async (
  id: string
): Promise<ApiResponse<{ success: boolean; message?: string }>> => {
  try {
    return await apiClient.delete(`${API_ROUTES.bookings.delete}?id=${id}`);
  } catch (error) {
    CustomCLogs(`Error deleting booking ${id}:`, error);
    throw error;
  }
};

export const getBookings = async (
  params?: Record<string, any>
): Promise<ApiResponse<{ success: boolean; data: any[] }>> => {
  try {
    return await apiClient.get(API_ROUTES.bookings.list, { params });
  } catch (error) {
    CustomCLogs("Error fetching bookings:", error);
    throw error;
  }
};

// For backward compatibility
export const bookingService = {
  createBooking,
  getBookingById,
  updateBooking,
  deleteBooking,
  getBookings,
};
